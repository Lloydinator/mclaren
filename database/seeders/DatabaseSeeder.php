<?php

namespace Database\Seeders;

use App\Models\GalleryImage;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        if (! User::where('email', 'test@example.com')->exists()) {
            User::factory()->create([
                'name' => 'Test User',
                'email' => 'test@example.com',
            ]);
        }

        $this->seedGalleryImages();
    }

    /**
     * Seed the gallery with a curated set of images.
     */
    private function seedGalleryImages(): void
    {
        $images = [
            ['title' => 'Building the Next Classroom', 'category' => 'Education', 'description' => 'Volunteers raise the walls of a new school in a growing community.'],
            ['title' => 'Books for Bright Futures', 'category' => 'Education', 'description' => 'Students receive textbooks and learning materials for the new term.'],
            ['title' => 'Teachers in Training', 'category' => 'Education', 'description' => 'Local educators gather for a professional development workshop.'],
            ['title' => 'Mobile Health Clinic', 'category' => 'Healthcare', 'description' => 'A community health worker provides checkups in a rural village.'],
            ['title' => 'Vaccination Drive', 'category' => 'Healthcare', 'description' => 'Families line up for immunizations at a pop-up clinic.'],
            ['title' => 'Clean Water Arrives', 'category' => 'Healthcare', 'description' => 'A newly installed well delivers safe drinking water to residents.'],
            ['title' => 'Seeds for the Season', 'category' => 'Economic Development', 'description' => 'Farmers receive tools and seeds to grow their harvests.'],
            ['title' => 'Market Day', 'category' => 'Economic Development', 'description' => 'Local entrepreneurs sell their goods at a thriving community market.'],
            ['title' => 'Small Business Loans', 'category' => 'Economic Development', 'description' => 'New funding helps a cooperative expand its workshop.'],
            ['title' => 'Community Volunteers', 'category' => 'Community', 'description' => 'Neighbors come together to build a shared gathering space.'],
            ['title' => 'A Place to Gather', 'category' => 'Community', 'description' => 'The finished community center opens its doors to everyone.'],
            ['title' => 'Celebrating Progress', 'category' => 'Community', 'description' => 'A community celebration marks another year of shared achievement.'],
        ];

        foreach ($images as $index => $image) {
            GalleryImage::updateOrCreate(
                ['title' => $image['title']],
                [
                    'description' => $image['description'],
                    'image_url' => 'https://picsum.photos/seed/mclaren-gallery-' . ($index + 1) . '/1920/1280',
                    'category' => $image['category'],
                    'sort_order' => $index,
                ]
            );
        }
    }
}
