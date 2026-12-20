<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\GalleryImage>
 */
class GalleryImageFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = ['Education', 'Healthcare', 'Economic Development', 'Community'];

        return [
            'title' => fake()->sentence(4),
            'description' => fake()->sentence(14),
            'image_url' => 'https://picsum.photos/seed/' . fake()->unique()->uuid . '/800/600',
            'category' => fake()->randomElement($categories),
            'sort_order' => fake()->numberBetween(0, 100),
        ];
    }
}
