#!/bin/bash

# Create video.html
cat > /data/.openclaw/workspace/orson-site/video.html << 'EOF'
<!DOCTYPE html>
<html lang="da">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Video - Orson.dk</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header>
        <div class="header-container">
            <nav>
                <div class="nav-menu">
                    <img src="images/bullet_nav.gif" alt="Menu" class="nav-icon">
                    <div class="dropdown"><a href="orsons_data.html">Orsons data</a></div>
                </div>
                <div class="nav-menu">
                    <img src="images/bullet_nav.gif" alt="Menu" class="nav-icon">
                    <div class="dropdown">
                        <a href="orson_billeder.html">Orson billeder</a>
                        <a href="orsons_venner.html">Orsons venner</a>
                        <a href="video.html">Video</a>
                    </div>
                </div>
                <div class="nav-menu">
                    <img src="images/bullet_nav.gif" alt="Menu" class="nav-icon">
                    <div class="dropdown">
                        <a href="tricks.html">Tricks</a>
                        <a href="spil.html">Spil</a>
                        <a href="skriv_til_o.html">Skriv til O</a>
                        <a href="mailingliste.html">Mailingliste</a>
                    </div>
                </div>
            </nav>
            <div class="logo">
                <a href="index.html"><img src="images/orson_logo.gif" alt="Orson" width="90" height="79"></a>
            </div>
            <div style="width: 100px;"></div>
        </div>
    </header>
    <main>
        <div class="content-box paw-bg">
            <h1>Video af Orson</h1>
            <p>
                Den oprindelige side indeholdt videoer i RealMedia format (.rm/.ram), 
                som desværre ikke understøttes af moderne browsere. Videoerne viste Orson 
                udføre sine tricks som "sit", "dæk", og "gi' fem".
            </p>
            <h2>Originale videoer (RealMedia - virker ikke længere):</h2>
            <ul style="list-style-position: inside;">
                <li>daek.rm - Orson lægger sig ned</li>
                <li>fisk.rm - Orson med fisk</li>
                <li>gi5.rm - Orson giver fem</li>
                <li>oogmpol.rm - Orson og Mpol</li>
                <li>oogrbaby.rm - Orson og baby</li>
                <li>orson1.rm - Orson generel</li>
                <li>sit.rm - Orson sidder</li>
            </ul>
            <p style="margin-top: 20px;">
                For at se Orson i aktion, tjek <a href="orson_billeder.html">billedgalleriet</a> 
                eller <a href="tricks.html">tricks siden</a>.
            </p>
            <br><br>
            <center><a href="index.html">Tilbage til forsiden</a></center>
        </div>
    </main>
</body>
</html>
EOF

echo "video.html created"
