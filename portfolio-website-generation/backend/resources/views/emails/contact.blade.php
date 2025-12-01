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
        }
        .header {
            background: linear-gradient(135deg, #00d9ff, #a855f7);
            color: white;
            padding: 20px;
            border-radius: 8px 8px 0 0;
        }
        .content {
            background: #f9f9f9;
            padding: 20px;
            border-radius: 0 0 8px 8px;
        }
        .field {
            margin-bottom: 15px;
        }
        .label {
            font-weight: bold;
            color: #00d9ff;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Nouveau message du portfolio</h2>
        </div>
        <div class="content">
            <div class="field">
                <span class="label">Nom:</span> {{ $data['name'] }}
            </div>
            <div class="field">
                <span class="label">Email:</span> {{ $data['email'] }}
            </div>
            <div class="field">
                <span class="label">Sujet:</span> {{ $data['subject'] }}
            </div>
            <div class="field">
                <span class="label">Message:</span>
                <p>{{ $data['message'] }}</p>
            </div>
        </div>
    </div>
</body>
</html>
