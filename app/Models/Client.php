<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Client extends Model
{
    use HasFactory, \Illuminate\Database\Eloquent\Concerns\HasUuids;

    protected $fillable = [
        'company_name',
        'contact_person',
        'email',
        'phone',
        'notes',
        'status',
    ];

    public function projects(): HasMany
    {
        return $this->hasMany(Project::class);
    }
}
