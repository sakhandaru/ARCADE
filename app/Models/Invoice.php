<?php

namespace App\Models;

use Database\Factories\InvoiceFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Invoice extends Model
{
    /** @use HasFactory<InvoiceFactory> */
    use HasFactory, HasUuids, SoftDeletes;

    protected $fillable = [
        'hunter_id',
        'invoice_number',
        'amount',
        'status',
        'due_date',
        'paid_at',
        'description',
    ];

    public function hunter(): BelongsTo
    {
        return $this->belongsTo(Hunter::class);
    }
}
