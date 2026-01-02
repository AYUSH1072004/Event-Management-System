<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Data; // 👈 Data model import
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Example User
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Dummy Data records
        Data::create([
            'title' => 'React Conference',
            'description' => 'Latest updates in React ecosystem',
            'date' => '2025-12-20',
        ]);

        Data::create([
            'title' => 'Laravel Workshop',
            'description' => 'Hands-on Blade & Tailwind session',
            'date' => '2025-12-22',
        ]);

        Data::create([
            'title' => 'UI/UX Meetup',
            'description' => 'Exploring premium design patterns',
            'date' => '2025-12-10',
        ]);
    }
}
