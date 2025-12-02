<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index()
    {
        // Return hardcoded projects for now
        $projects = [
            [
                'id' => 'educbest',
                'slug' => 'educbest',
                'title' => 'EducBest',
                'category' => 'Application de gestion scolaire',
                'description' => 'Application complète de gestion pour écoles avec inscription en ligne, paiement et gestion des classes.',
                'technologies' => ['Laravel', 'PHP', 'Flutter', 'MySQL', 'Dart'],
                'period' => 'Juin-Août 2024',
                'role' => 'Développeuse Frontend/Backend',
            ],
            [
                'id' => 'deep-learning',
                'slug' => 'deep-learning',
                'title' => 'Modèles Deep Learning',
                'category' => 'Data Science & IA',
                'description' => 'Entraînement et déploiement de modèles de Deep Learning avec TensorFlow et Keras.',
                'technologies' => ['TensorFlow', 'Keras', 'Python', 'Pandas', 'NumPy'],
                'period' => '2025',
                'role' => 'Data Scientist & ML Engineer',
            ],
        ];

        return response()->json([
            'success' => true,
            'data' => $projects,
        ]);
    }

    public function show($slug)
    {
        // Return project by slug
        return response()->json([
            'success' => true,
            'data' => [
                'slug' => $slug,
                'title' => 'Project Title',
                'description' => 'Project description...',
            ],
        ]);
    }
}
