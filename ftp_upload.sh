#!/bin/bash

# FTP Upload Script for orson.dk
# Uploads all files from orson-site/ to www.orson.dk/htdocs/

FTP_HOST="www.orson.dk"
FTP_USER="orsondk"
FTP_PASS="4ywjjezx6z"
FTP_BASE="/htdocs"
LOCAL_BASE="/data/.openclaw/workspace/orson-site"

# Counters
SUCCESS_COUNT=0
ERROR_COUNT=0
TOTAL_FILES=0

# Log file
LOG_FILE="/tmp/ftp_upload_log.txt"
ERROR_FILE="/tmp/ftp_upload_errors.txt"

echo "Starting FTP upload to $FTP_HOST at $(date)" | tee "$LOG_FILE"
echo "" > "$ERROR_FILE"

# Function to upload a single file
upload_file() {
    local local_path="$1"
    local relative_path="${local_path#$LOCAL_BASE/}"
    local remote_path="$FTP_BASE/$relative_path"
    
    echo "Uploading: $relative_path" | tee -a "$LOG_FILE"
    
    if curl --ftp-create-dirs -T "$local_path" \
         "ftp://$FTP_HOST$remote_path" \
         --user "$FTP_USER:$FTP_PASS" \
         --silent --show-error 2>>"$ERROR_FILE"; then
        ((SUCCESS_COUNT++))
        return 0
    else
        echo "ERROR uploading: $relative_path" | tee -a "$ERROR_FILE"
        ((ERROR_COUNT++))
        return 1
    fi
}

# Get list of all files (excluding the upload script itself)
echo "Scanning files..."
TOTAL_FILES=$(find "$LOCAL_BASE" -type f ! -name "ftp_upload.sh" ! -name "deploy.sh" ! -name "create_pages.sh" | wc -l)
echo "Found $TOTAL_FILES files to upload"
echo ""

# Upload all files
while IFS= read -r file; do
    upload_file "$file"
done < <(find "$LOCAL_BASE" -type f ! -name "ftp_upload.sh" ! -name "deploy.sh" ! -name "create_pages.sh")

echo ""
echo "========================================" | tee -a "$LOG_FILE"
echo "Upload Complete at $(date)" | tee -a "$LOG_FILE"
echo "Total files processed: $TOTAL_FILES" | tee -a "$LOG_FILE"
echo "Successfully uploaded: $SUCCESS_COUNT" | tee -a "$LOG_FILE"
echo "Errors: $ERROR_COUNT" | tee -a "$LOG_FILE"
echo "========================================" | tee -a "$LOG_FILE"

if [ $ERROR_COUNT -gt 0 ]; then
    echo ""
    echo "Errors encountered. See $ERROR_FILE for details."
    cat "$ERROR_FILE"
fi

exit $ERROR_COUNT
