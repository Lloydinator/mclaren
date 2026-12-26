<?php

namespace App\Http\Controllers;

// use App\Models\GalleryImage;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    /**
     * Display the gallery.
     */
    public function index(): Response
    {
        // Commented out DB call for now — replace with sample images below.
        // $images = GalleryImage::query()
        //     ->orderBy('sort_order')
        //     ->orderByDesc('created_at')
        //     ->get()
        //     ->map(fn (GalleryImage $image) => [
        //         'id' => $image->id,
        //         'title' => $image->title,
        //         'description' => $image->description,
        //         'image_url' => $image->image_url,
        //         'category' => $image->category,
        //     ])
        //     ->values();

        $images = [
            ['id' => 1, 'title' => 'Building the Next Classroom', 'category' => 'Education', 'description' => 'Volunteers raise the walls of a new school in a growing community.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-1/1920/1280'],
            ['id' => 2, 'title' => 'Books for Bright Futures', 'category' => 'Education', 'description' => 'Students receive textbooks and learning materials for the new term.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-2/1920/1280'],
            ['id' => 3, 'title' => 'Teachers in Training', 'category' => 'Education', 'description' => 'Local educators gather for a professional development workshop.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-3/1920/1280'],
            ['id' => 4, 'title' => 'Mobile Health Clinic', 'category' => 'Healthcare', 'description' => 'A community health worker provides checkups in a rural village.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-4/1920/1280'],
            ['id' => 5, 'title' => 'Vaccination Drive', 'category' => 'Healthcare', 'description' => 'Families line up for immunizations at a pop-up clinic.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-5/1920/1280'],
            ['id' => 6, 'title' => 'Clean Water Arrives', 'category' => 'Healthcare', 'description' => 'A newly installed well delivers safe drinking water to residents.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-6/1920/1280'],
            ['id' => 7, 'title' => 'Seeds for the Season', 'category' => 'Economic Development', 'description' => 'Farmers receive tools and seeds to grow their harvests.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-7/1920/1280'],
            ['id' => 8, 'title' => 'Market Day', 'category' => 'Economic Development', 'description' => 'Local entrepreneurs sell their goods at a thriving community market.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-8/1920/1280'],
            ['id' => 9, 'title' => 'Small Business Loans', 'category' => 'Economic Development', 'description' => 'New funding helps a cooperative expand its workshop.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-9/1920/1280'],
            ['id' => 10, 'title' => 'Community Volunteers', 'category' => 'Community', 'description' => 'Neighbors come together to build a shared gathering space.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-10/1920/1280'],
            ['id' => 11, 'title' => 'A Place to Gather', 'category' => 'Community', 'description' => 'The finished community center opens its doors to everyone.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-11/1920/1280'],
            ['id' => 12, 'title' => 'Celebrating Progress', 'category' => 'Community', 'description' => 'A community celebration marks another year of shared achievement.', 'image_url' => 'https://picsum.photos/seed/mclaren-gallery-12/1920/1280'],
        ];

        return Inertia::render('Gallery', [
            'images' => $images,
        ]);
    }
}
