<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = [
            [
                'id' => 1,
                'slug' => 'educbest',
                'title' => 'Application de gestion pour écoles - EducBest',
                'description' => 'Système complet de gestion scolaire avec inscription en ligne, paiements et gestion des classes',
                'shortDescription' => 'Gestion scolaire complète',
                'image' => '/images/school-management-dashboard-interface.jpg',
                'technologies' => ['Laravel', 'Flutter', 'PHP', 'MySQL', 'Dart'],
                'role' => 'Développeuse Frontend/Backend',
                'date' => 'Juin - Août 2024',
                'features' => [
                    'Inscription en ligne des élèves',
                    'Système de paiement intégré',
                    'Gestion des classes et emplois du temps',
                    'Interface mobile avec Flutter',
                    'Tableau de bord administrateur'
                ],
                'challenges' => 'Intégration du système de paiement sécurisé et synchronisation temps réel',
                'outcome' => 'Déployé avec succès dans plusieurs écoles, réduction de 60% du temps d\'inscription'
            ],
            [
                'id' => 2,
                'slug' => 'deep-learning',
                'title' => 'Entraînement de modèles Deep Learning',
                'description' => 'Projet d\'IA avec entraînement de réseaux de neurones, préparation de données et dashboard de visualisation',
                'shortDescription' => 'Deep Learning & IA',
                'image' => '/images/deep-learning-neural-network-visualization-dashboa.jpg',
                'technologies' => ['Python', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'Matplotlib'],
                'role' => 'Data Scientist',
                'date' => '2025',
                'company' => 'Coding Academy by Epitech',
                'features' => [
                    'Préparation et nettoyage de datasets',
                    'Architecture de réseaux de neurones convolutifs',
                    'Entraînement et validation de modèles',
                    'Dashboard de visualisation des métriques',
                    'Optimisation des hyperparamètres'
                ],
                'challenges' => 'Optimisation de la performance et gestion de datasets volumineux',
                'outcome' => 'Précision de 94% sur le dataset de validation'
            ],
            [
                'id' => 3,
                'slug' => 'yowl',
                'title' => 'YOWL - Mini réseau social',
                'description' => 'Plateforme sociale pour collecter, centraliser et afficher les avis utilisateurs',
                'shortDescription' => 'Réseau social d\'avis',
                'image' => '/images/social-media-platform-interface-with-posts-and-com.jpg',
                'technologies' => ['Vue.js', 'Laravel', 'PHP', 'MySQL', 'TailwindCSS'],
                'role' => 'Full Stack Developer',
                'date' => '2025',
                'company' => 'Coding Academy by Epitech',
                'features' => [
                    'Publication et partage d\'avis',
                    'Système de likes et commentaires',
                    'Fil d\'actualité personnalisé',
                    'Profils utilisateurs',
                    'API RESTful'
                ],
                'challenges' => 'Architecture scalable et gestion temps réel des interactions',
                'outcome' => 'Interface fluide et responsive avec excellent engagement utilisateur'
            ],
            [
                'id' => 4,
                'slug' => 'graphic-design',
                'title' => 'Portfolio Graphisme & Montage',
                'description' => 'Collection de créations visuelles: affiches, flyers, bannières et montages vidéo',
                'shortDescription' => 'Design graphique',
                'image' => '/images/graphic-design-portfolio-posters-and-flyers.jpg',
                'technologies' => ['Photoshop', 'Premiere Pro', 'Illustrator', 'After Effects'],
                'role' => 'Designer Graphique',
                'date' => '2022',
                'company' => 'Best Experts-Conseils',
                'features' => [
                    'Design d\'affiches événementielles',
                    'Création de flyers publicitaires',
                    'Bannières web et réseaux sociaux',
                    'Montage vidéo promotionnel',
                    'Identité visuelle'
                ],
                'outcome' => 'Portfolio diversifié avec plus de 50 créations pour clients variés'
            ],
            [
                'id' => 5,
                'slug' => 'crud-apps',
                'title' => 'Applications CRUD Mobile & Web',
                'description' => 'Mini-projets de gestion de données avec Flutter, Laravel et scripts Python',
                'shortDescription' => 'CRUD & Data Processing',
                'image' => '/images/mobile-app-crud-interface-with-data-tables.jpg',
                'technologies' => ['Flutter', 'Laravel', 'Python', 'Pandas', 'MySQL'],
                'role' => 'Développeuse Full Stack',
                'date' => '2024-2025',
                'features' => [
                    'Interfaces CRUD complètes',
                    'Scripts Python de nettoyage de données',
                    'Synchronisation mobile/web',
                    'Export de données (CSV, Excel)',
                    'Validation et sécurité'
                ],
                'outcome' => 'Librairie réutilisable de composants et scripts pour futurs projets'
            ]
        ];

        return response()->json([
            'success' => true,
            'data' => $projects
        ]);
    }

    public function show($slug)
    {
        $projects = $this->index()->getData()->data;
        
        $project = collect($projects)->firstWhere('slug', $slug);

        if (!$project) {
            return response()->json([
                'success' => false,
                'message' => 'Projet non trouvé'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $project
        ]);
    }
}
