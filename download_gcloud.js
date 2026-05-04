const https = require('https');
const fs = require('fs');

const file = fs.createWriteStream("gcloud.zip");
https.get("https://dl.google.com/dl/cloudsdk/channels/rapid/downloads/google-cloud-cli-windows-x86_64.zip", function(response) {
  response.pipe(file);
  file.on("finish", () => {
      file.close();
      console.log("Download Completed");
  });
});
