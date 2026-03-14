<?php

namespace App\Http\Controllers;

use App\Models\Commit;
use App\Models\PullRequest;
use App\Models\Repository;
use App\Models\Task;
use App\Models\TaskActivity;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class GitHubWebhookController extends Controller
{
    public function handle(Request $request)
    {
        $event = $request->header('X-GitHub-Event');
        $payload = $request->all();

        Log::info("GitHub Webhook Received: {$event}");

        // Find Repository
        $repoFullName = $payload['repository']['full_name'] ?? null;
        if (! $repoFullName) {
            return response()->json(['message' => 'Invalid payload'], 400);
        }

        $repository = Repository::where('repo_name', $repoFullName)->first();
        if (! $repository) {
            Log::warning("Repository not found in ARCADE: {$repoFullName}");

            return response()->json(['message' => 'Repository not tracked'], 200); // 200 anyway to prevent retries
        }

        // Signature verification (Optional but recommended)
        if ($repository->webhook_secret) {
            $signature = $request->header('X-Hub-Signature-256');
            $computed = 'sha256='.hash_hmac('sha256', $request->getContent(), $repository->webhook_secret);

            if (! hash_equals($signature, $computed)) {
                return response()->json(['message' => 'Invalid signature'], 403);
            }
        }

        switch ($event) {
            case 'push':
                $this->handlePush($repository, $payload);
                break;
            case 'pull_request':
                $this->handlePullRequest($repository, $payload);
                break;
        }

        return response()->json(['message' => 'Processed'], 200);
    }

    protected function handlePush(Repository $repository, array $payload)
    {
        foreach ($payload['commits'] as $commitData) {
            $message = $commitData['message'];
            $taskId = $this->extractTaskId($message);

            $commit = Commit::updateOrCreate(
                ['commit_hash' => $commitData['id']],
                [
                    'repository_id' => $repository->id,
                    'task_id' => $taskId,
                    'author_name' => $commitData['author']['name'],
                    'author_email' => $commitData['author']['email'],
                    'message' => $message,
                    'date' => date('Y-m-d H:i:s', strtotime($commitData['timestamp'])),
                ]
            );

            if ($taskId) {
                $this->logTaskActivity($taskId, 'Code Pushed: '.Str::limit($message, 50), [
                    'commit_url' => $commitData['url'] ?? null,
                    'author' => $commitData['author']['name'],
                ]);
            }
        }
    }

    protected function handlePullRequest(Repository $repository, array $payload)
    {
        $prData = $payload['pull_request'];
        $action = $payload['action'];
        $taskId = $this->extractTaskId($prData['title'].' '.($prData['body'] ?? ''));

        $pullRequest = PullRequest::updateOrCreate(
            [
                'repository_id' => $repository->id,
                'pr_number' => $payload['number'],
            ],
            [
                'task_id' => $taskId,
                'title' => $prData['title'],
                'author_name' => $prData['user']['login'],
                'status' => $this->mapPrStatus($prData),
                'url' => $prData['html_url'],
            ]
        );

        if ($taskId) {
            if ($action === 'opened') {
                $task = Task::find($taskId);
                if ($task && ! in_array($task->status, ['review', 'done'])) {
                    $task->update(['status' => 'review']);
                    $this->logTaskActivity($taskId, 'Pull Request Opened', ['url' => $prData['html_url']]);
                }
            } elseif ($action === 'closed' && ($prData['merged'] ?? false)) {
                $task = Task::find($taskId);
                if ($task) {
                    $task->update(['status' => 'done']);
                    $this->logTaskActivity($taskId, 'Pull Request Merged & Task Completed', ['url' => $prData['html_url']]);
                }
            }
        }
    }

    protected function extractTaskId(string $text): ?string
    {
        // Simple regex to find UUID-like task IDs or IDs prefixed with #
        // In this project we use UUIDs. We look for # followed by uuid or partial uuid
        if (preg_match('/#([0-9a-f-]{36})/', $text, $matches)) {
            return $matches[1];
        }

        return null;
    }

    protected function mapPrStatus(array $prData): string
    {
        if ($prData['merged'] ?? false) {
            return 'merged';
        }
        if ($prData['state'] === 'closed') {
            return 'closed';
        }

        return 'open';
    }

    protected function logTaskActivity(string $taskId, string $description, array $metadata = [])
    {
        // Use a system user or the first super_admin if context is missing
        $userId = User::whereHas('role', function ($q) {
            $q->where('name', 'super_admin');
        })->first()?->id;

        TaskActivity::create([
            'task_id' => $taskId,
            'user_id' => $userId,
            'type' => 'git_sync',
            'description' => $description,
            'metadata' => $metadata,
        ]);
    }
}
