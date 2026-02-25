#!/bin/bash

# Deploy Orson.dk to bandstack.ai/orson via FTP
# Usage: ./deploy.sh

FTP_HOST="ftp.bandstack.ai"
FTP_USER="u177491757.bandstack"
FTP_PASS="$FTP_PASSWORD"
REMOTE_DIR="/orson"
LOCAL_DIR="/data/.openclaw/workspace/orson-site"

if [ -z "$FTP_PASSWORD" ]; then
    echo "Error: FTP_PASSWORD environment variable not set"
    exit 1
fi

echo "======================================"
echo "Deploying Orson.dk to bandstack.ai/orson"
echo "======================================"

# Function to upload a file
upload_file() {
    local local_file="$1"
    local remote_path="$2"
    
    echo "Uploading: $remote_path"
    
    curl -T "$local_file" \
        "ftp://$FTP_HOST$remote_path" \
        --user "$FTP_USER:$FTP_PASS" \
        --ftp-create-dirs \
        -s -S
    
    if [ $? -eq 0 ]; then
        echo "  ✓ Success"
    else
        echo "  ✗ Failed"
        return 1
    fi
}

# Upload HTML files
echo ""
echo "Uploading HTML files..."
cd "$LOCAL_DIR"
for file in *.html; do
    upload_file "$LOCAL_DIR/$file" "$REMOTE_DIR/$file"
done

# Upload CSS
echo ""
echo "Uploading CSS..."
mkdir -p css
for file in css/*.css; do
    if [ -f "$file" ]; then
        upload_file "$LOCAL_DIR/$file" "$REMOTE_DIR/$file"
    fi
done

# Upload JS
echo ""
echo "Uploading JavaScript..."
for file in js/*.js; do
    if [ -f "$file" ]; then
        upload_file "$LOCAL_DIR/$file" "$REMOTE_DIR/$file"
    fi
done

# Upload images
echo ""
echo "Uploading images..."
for file in images/*; do
    if [ -f "$file" ]; then
        filename=$(basename "$file")
        upload_file "$file" "$REMOTE_DIR/images/$filename"
    fi
done

# Upload photo galleries
echo ""
echo "Uploading photo galleries..."
for gallery in photos/*; do
    if [ -d "$gallery" ]; then
        gallery_name=$(basename "$gallery")
        echo "  Gallery: $gallery_name"
        
        # Upload main photos
        for photo in "$gallery"/*.jpg "$gallery"/*.gif; do
            if [ -f "$photo" ]; then
                filename=$(basename "$photo")
                upload_file "$photo" "$REMOTE_DIR/photos/$gallery_name/$filename"
            fi
        done
        
        # Upload thumbs if they exist
        if [ -d "$gallery/thumbs" ]; then
            for thumb in "$gallery/thumbs"/*; do
                if [ -f "$thumb" ]; then
                    filename=$(basename "$thumb")
                    upload_file "$thumb" "$REMOTE_DIR/photos/$gallery_name/thumbs/$filename"
                fi
            done
        fi
    fi
done

# Upload games
echo ""
echo "Uploading games..."
for game in games/*; do
    if [ -d "$game" ]; then
        game_name=$(basename "$game")
        echo "  Game: $game_name"
        
        for file in "$game"/*; do
            if [ -f "$file" ]; then
                filename=$(basename "$file")
                upload_file "$file" "$REMOTE_DIR/games/$game_name/$filename"
            fi
        done
    fi
done

echo ""
echo "======================================"
echo "Deployment complete!"
echo "Site should be available at:"
echo "https://bandstack.ai/orson/"
echo "======================================"
