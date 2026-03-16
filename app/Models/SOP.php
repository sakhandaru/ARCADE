<?php

namespace App\Models;

use Database\Factories\SOPFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class SOP extends Model
{
    /** @use HasFactory<SOPFactory> */
    use HasFactory, HasUuids, SoftDeletes;

    protected $table = 's_o_p_s';

    protected $fillable = [
        'title',
        'slug',
        'category',
        'content',
        'version',
        'author_id',
    ];

    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'author_id');
    }
}
