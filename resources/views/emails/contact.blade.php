<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background: #f4f4f4;
        }
        .content {
            background: white;
            padding: 30px;
            border-radius: 10px;
        }
        .header {
            border-bottom: 3px solid #0066ff;
            padding-bottom: 20px;
            margin-bottom: 20px;
        }
        .field {
            margin-bottom: 15px;
        }
        .label {
            font-weight: bold;
            color: #0066ff;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            font-size: 12px;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="content">
            <div class="header">
                <h2>Nouveau message de contact</h2>
            </div>
            
            <div class="field">
                <span class="label">Nom:</span><br>
                {{ $data['name'] }}
            </div>
            
            <div class="field">
                <span class="label">Email:</span><br>
                <a href="mailto:{{ $data['email'] }}">{{ $data['email'] }}</a>
            </div>
            
            <div class="field">
                <span class="label">Sujet:</span><br>
                {{ $data['subject'] }}
            </div>
            
            <div class="field">
                <span class="label">Message:</span><br>
                <p style="white-space: pre-wrap;">{{ $data['message'] }}</p>
            </div>
            
            <div class="footer">
                <p>Ce message a été envoyé depuis le formulaire de contact du portfolio de Marie-Conceptia ANIAMBOSSOU</p>
            </div>
        </div>
    </div>
</body>
</html>
