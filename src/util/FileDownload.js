import ReactNativeBlobUtil from 'react-native-blob-util'


const FileDownload = (messageFile, downloadedDocName) => {
  if (!downloadedDocName) {
    console.log(' downloadedDocName is undefined or null.');
    return;
  }
const android = ReactNativeBlobUtil.android
ReactNativeBlobUtil
        .config({
            addAndroidDownloads : {
              title: 'test',
                fileCache: false,
                useDownloadManager : true, // <-- this is the only thing required
                // Optional, override notification setting (default to true)
                notification : true,
                overwrite: true,
                // Optional, but recommended since android DownloadManager will fail when
                // the url does not contains a file extension, by default the mime type will be text/plain
            //    mime : 'application/pdf',
                description : 'File downloaded by download manager.'
            }
        })
          let base64Str = messageFile;
          let pdfLocation = ReactNativeBlobUtil.fs.dirs.DocumentDir + '/' + downloadedDocName;
          let ext ='.'+downloadedDocName.split('.').pop();
          ReactNativeBlobUtil.fs.writeFile(pdfLocation, base64Str, 'base64')
    .then(() => {
        if (Platform.OS === "ios") {
          ReactNativeBlobUtil.ios.openDocument(pdfLocation );
        } else {
          if (ext === ".pdf") {
            ReactNativeBlobUtil.android.actionViewIntent(pdfLocation, 'application/pdf');
          } else if (ext === ".doc") {
            ReactNativeBlobUtil.android.actionViewIntent(pdfLocation, 'application/msword');
          }else if (ext === ".docx") {
            ReactNativeBlobUtil.android.actionViewIntent(pdfLocation, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
          }else if (ext === ".jpeg" || ext === ".jpg") {

            ReactNativeBlobUtil.android.actionViewIntent(pdfLocation, 'image/jpeg');
          }else if (ext === ".png") {
            ReactNativeBlobUtil.android.actionViewIntent(pdfLocation, 'image/png');
          }
          //  RNFetchBlob.android.actionViewIntent(pdfLocation, 'application/pdf');

        }
    })
    .catch((errorMessage) => {
      console.log("errorMessage "+errorMessage);
    })

          // the path of downloaded file
          // resp.path()

}
export default FileDownload;
