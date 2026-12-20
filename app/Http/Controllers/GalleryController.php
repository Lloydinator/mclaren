<?php

namespace App\Http\Controllers;

use App\Models\GalleryImage;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    /**
     * Display the gallery.
     */
    public function index(): Response
    {
        $images = GalleryImage::query()
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (GalleryImage $image) => [
                'id' => $image->id,
                'title' => $image->title,
                'description' => $image->description,
                'image_url' => $image->image_url,
                'category' => $image->category,
            ])
            ->values();

        return Inertia::render('Gallery', [
            'images' => $images,
        ]);
    }
}
