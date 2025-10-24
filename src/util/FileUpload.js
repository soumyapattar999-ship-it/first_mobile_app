import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Modal,
  Image,
  Alert,
  ActivityIndicator,
  PermissionsAndroid,
  Button,
  TouchableWithoutFeedback
} from 'react-native';
// import DocumentPicker from 'react-native-document-picker';
import { pick, types } from '@react-native-documents/picker';
import ImageResizer from 'react-native-image-resizer';
import RNFS from 'react-native-fs';
import { appStyles } from '../styles/pgrsStyles.js';
import useCameraWithLocation from '../views/useCameraWithLocation.js';
import ViewShot from 'react-native-view-shot';
import FileViewer from 'react-native-file-viewer';
 
const FileUpload = (props) => {
  const { capturePhotoWithLocation, photoUri, location, photoName,setPhotoUri, setPhotoName , setLocation } = useCameraWithLocation();
 
  const [singleFile, setSingleFile] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const imageContainerRef = useRef();
  const [isPhotoCaptured, setIsPhotoCaptured] = useState(false);
  const [resizedImageUri, setResizedImageUri] = useState(null);
  const [screenshotBlob, setScreenshotBlob] = useState(null);
  const [capturing, setCapturing] = useState(false);
  const [opacity, setOpacity] = useState(1);
 
 
  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
 
    return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
  };
 
 
  useEffect(() => {
    if (photoUri && location) {
      handleOkButton();
    }
  }, [photoUri,location]);
 
  const captureAndStorePhotoInfo = async () => {
    if (capturing) return;
 
   
    try {
      setCapturing(true); // Block further captures
      setPhotoUri(null)
      setLocation(null)
      setLoading(true);
      // props.setNext(true)
      setModalVisible(false);
      const photoUri = await capturePhotoWithLocation();  // Ensure this function works and returns a URI
     
      if (!photoUri) {
        throw new Error('Failed to capture photo');
      }
 
      // Step 3: Store the photo URI in the state (you can adjust how you want to store it)
      setResizedImageUri(photoUri);
      setIsPhotoCaptured(true);
 
    } catch (error) {
      console.warn('Error capturing photo or location:', error);
    } finally {
      setLoading(false);
      // props.setNext(false)
      setCapturing(false);
    }
  };
 
 
  const handleOkButton = async () => {
 
    setOpacity(1)
    setLoading(true);
    // props.setNext(true)
    setModalVisible(false);
    setSingleFile(false)
 
    try {
      setOpacity(1)
    setCapturing(true)
 
      // Capture the new image
  imageContainerRef.current.capture().then(async(uri)=>{
 // Resize the captured image
 const resizedImageData = await ImageResizer.createResizedImage(uri, 800, 600, 'PNG', 100);
 const pngUri = resizedImageData.uri;
 
 // Convert the resized image to Base64
 const base64Image = await convertToBase64(pngUri);
 const fileName = `img_${getCurrentDateTime()}`;
 const ext = '.png';
 props.setSelectedFileUri(pngUri);
 props.setSelectedFileInfo(fileName, base64Image, ext, pngUri);
 
 // Fetch the image as a Blob for further processing
 const response = await fetch(pngUri);
 const imageBlob = await response.blob();
 
 // Check if the image size exceeds 2MB
 if (imageBlob.size > 2 * 1024 * 1024) { 
   const resizedAgainData = await ImageResizer.createResizedImage(uri, 600, 450, 'PNG', 80);
   const newUri = resizedAgainData.uri;
   const newResponse = await fetch(newUri);
   const newBlob = await newResponse.blob();
 
   if (newBlob.size > 2 * 1024 * 1024) {
     Alert.alert("Error", "Image size exceeds the limit of 2MB.");
     return;
   }
 
   // Set resized image URI and Blob
   setResizedImageUri(newUri);
   setScreenshotBlob(newBlob);
 } else {
   setResizedImageUri(pngUri);
   setScreenshotBlob(imageBlob);
 }
      }).catch((error)=>{
        console.error('Error capturing image:', error);
        Alert.alert('Error', 'Failed to capture image.');
      });
 
     
 
    } catch (error) {
      console.error('Error capturing screenshot:', error);
      Alert.alert("Error", "Failed to capture screenshot.");
    } finally {
      setLoading(false);
      // props.setNext(false)
      setCapturing(false);
    }
  };
 
  const convertToBase64 = async (uri) => {
    try {
      const base64String = await RNFS.readFile(uri, 'base64');
      return base64String;
    } catch (error) {
      console.error('Error converting image to Base64:', error);
      Alert.alert('Error', 'Failed to convert image to Base64');
      return null;
    }finally{
      setOpacity(0)
    }
  };
 
  useEffect(() => {
    console.log('photoUri updated:', photoUri);
  }, [photoUri]);
 
  useEffect(() => {
    console.log('resizedImageUri updated:', resizedImageUri);
  }, [resizedImageUri]);
 
  const clearPreviousState = () => {
    setResizedImageUri(null);
    setScreenshotBlob(null); 
    setIsPhotoCaptured(false); 
    setPhotoUri(null)
    setPhotoName(null)
    setLocation(null)
  };
 
  useEffect(() => {
    console.log('State updated:', { isPhotoCaptured, resizedImageUri, screenshotBlob });
  }, [isPhotoCaptured, resizedImageUri, screenshotBlob]);
  // Update the selected file information whenever it changes
   useEffect(() => {
    //  console.log('Selected File Info:', props.selectedFileInfo);
   }, [props.selectedFileInfo]);
 
 
  // Function to handle file selection from device
  const selectOneFile = async () => {
    try {
      const res = await pick({
        type: [types.pdf, types.doc, types.docx, types.images],
        allowMultiSelection: true,
      });
 
      for (let resItem of res) {
        RNFS.readFile(resItem.uri, 'base64').then((data) => {
          var ext = '.' + resItem.name.split('.').pop();
          if (resItem.type === 'image/jpeg') {
            props.setFileTypeCheck('.jpeg');
          }
          if (resItem.type === 'application/pdf') {
            props.setFileTypeCheck('.pdf');
          }
          props.setSelectedFileUri( resItem.uri)
          const uri = resItem.uri;
          const file = resItem.name;
          const filename = file.split('.').slice(0, -1).join('.');
          props.setSelectedFileInfo(filename,data,ext,uri)
        });
      }
      setSingleFile(res)
      setModalVisible(false); // Close modal after file selection
     
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        Alert.alert('Canceled from file picker');
        setLoading(false);
        // props.setNext(false)
      } else {
        Alert.alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  };
 
  const selectTwoFileType = async () => {
    try {
      const res = await pick({
        type: [types.pdf, types.images],
      });
      const data = await RNFS.readFile(res.uri, 'base64');
      let data1 = '';
      if (res.type === 'image/jpeg') {
        props.setFileTypeCheck('image');
        data1 = 'data:image/jpeg;base64,' + data;
      } else if (res.type === 'application/pdf') {
        props.setFileTypeCheck('pdf');
        data1 = 'data:application/pdf;base64,' + data;
      }
      props.setSelectedUc(data1);
      setSingleFile(res);
      setModalVisible(false)
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
       Alert.alert('Canceled from file picker');
       setLoading(false);
      //  props.setNext(false)
      } else {
        Alert.alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  };
  // Function to open the camera and capture a photo
 
  const showSelectedFile = ({ item, index }) => {
      return (
        <TouchableOpacity onPress={() => {
          openFile(item.document_uri , item.document_name)
          console.log("clicked")
        }}>
          <Text style={props.setConditions1 ? [ styles.imagetext1] : [styles.imagetext2]}>
            {index + 1}. {String(item.document_name)}
          </Text>
        </TouchableOpacity>
      );
    };
 
    const openFile = (uri) => {
      FileViewer.open(uri, {showOpenWithDialog: true})
     
        .then(() => console.log('File opened successfully'))
        .catch(() => console.log('Error opening file: '));
    };
 
 
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {loading && (
         <View style={props.setConditions1 ? styles.loadingContainer : styles.loadingContainer1}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}
      <View style={styles.container}>
        <TouchableOpacity
          style={[appStyles.fileChooseButtonStyle, { alignSelf: 'center' }]}
          onPress={() => setModalVisible(true)}
        >
          <Text style={[appStyles.buttonText, { fontSize: 16 }]}>
            {global.stringsToRender.choose_doc}
          </Text>
        </TouchableOpacity>
        <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      {/* Close modal when tapping outside */}
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
        <View style={styles.modalBackground}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <View style={styles.modalView}>
              <>
      <TouchableOpacity style={styles.button} onPress={captureAndStorePhotoInfo}>
        <Text style={styles.buttonText}>Camera</Text>
      </TouchableOpacity>
     
      <TouchableOpacity
        style={styles.button}
        onPress={props.fileType === 'one' ? selectOneFile : selectTwoFileType}
      >
        <Text style={styles.buttonText}>Choose from Device</Text>
      </TouchableOpacity>
    </>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
   {props.setConditions1 ? (
    <>
     <View>
      <ViewShot
        style={props.setConditions1 ? [ styles.imageContainer,{opacity:opacity}] : [styles.imageContainer1,{opacity : opacity}]}  // Apply the style based on setConditions1
        ref={imageContainerRef}
      >
        <Image style={styles.cameraImage} source={{ uri: photoUri }}/>
        {location && (<View style={styles.textOverlay}>
          <Text style={styles.locationText}>Latitude: {location?.latitude}</Text>
          <Text style={styles.locationText}>Longitude: {location?.longitude}</Text>
        </View>)}
        {/* {photoName && (
          <Text style={styles.imageNameText}>{photoName}</Text>
        )} */}
      </ViewShot>
    </View>
   
    <View style={styles.fileListContainer}>
          <FlatList
            data={props.selectedFileInfo}
            renderItem={({ item, index }) => showSelectedFile({ item, index })}
            keyExtractor={(item, index) => `${item.document_name}-${index}`}
            contentContainerStyle={styles.fileList}
            style={props.setConditions1 ? {flexGrow: 1, paddingBottom: '100%' }:{flexGrow: 1}}
          />
        </View>
     
    </>
   ): (
    <>

<View style={styles.fileListContainer}>
          <FlatList
            data={props.selectedFileInfo}
            renderItem={({ item, index }) => showSelectedFile({ item, index })}
            keyExtractor={(item, index) => `${item.document_name}-${index}`}
            contentContainerStyle={styles.fileList}
            style={props.setConditions1 ? {flexGrow: 1, paddingBottom: '100%' }:{flexGrow: 1}}
          />
        </View>
     
     <View>
      <ViewShot
        style={props.setConditions1 ? [ styles.imageContainer,{opacity:opacity}] : [styles.imageContainer1,{opacity : opacity}]}  // Apply the style based on setConditions1
        ref={imageContainerRef}
      >
        <Image style={styles.cameraImage} source={{ uri: photoUri }}/>
        {location && (<View style={styles.textOverlay}>
          <Text style={styles.locationText}>Latitude: {location?.latitude}</Text>
          <Text style={styles.locationText}>Longitude: {location?.longitude}</Text>
        </View>)}
        {/* {photoName && (
          <Text style={styles.imageNameText}>{photoName}</Text>
        )} */}
      </ViewShot>
    </View>
   

    </>
   )}
   
      </View>
    </SafeAreaView>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
 
  cancelButton: {
    position: 'absolute',
    top: -5,
    right: 5,
    padding: 5,
  },
  cancelText: {
    fontSize: 24,
    color: 'red',
  },
 
  imageContainer: {
    width: 200,
    height: 200,
    marginTop: '10%',
    alignSelf: 'center',
    position: 'relative',
    borderRadius: 10,
    opacity:1,
  },
  imageContainer1: {
 
    width: 200,
    height: 200,
    marginTop: '10%',
    alignSelf: 'center',
    position: 'relative',
    borderRadius: 10,
    opacity:1,
  },
 
  textOverlay: {
    position: 'absolute',
    bottom: 5,
    left: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 5,
    borderRadius: 5,
  },
 
  locationText: {
    color: 'white',
    fontSize: 12,
  },
 
  locationErrorText: {
    color: 'red',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 5,
  },
 
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
 
  cameraImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 10,
  },
 
  imageNameText: {
    marginTop: '1%',
    fontSize: 14,
    color: 'blue',
    paddingBottom:'30%'
  },
 
  loadingContainer: {
    position: 'absolute',
    top: 0, 
    left: 0,
    transform: [{ translateX: 5 }, { translateY: 90 }],
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
        right: 0,
    bottom: 0,
  },
 
  loadingContainer1: {
    position: 'absolute',
    top: 0, 
    left: 0,
    transform: [{ translateX: 5 }, { translateY: -100 }],
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
        right: 0,
    bottom: 0,
  },
  imagetext1:{
   textAlign: 'center',
   fontSize: 14,
   color: 'blue',
   marginLeft:7
  },
  imagetext2:{
    textAlign: 'center',
   fontSize: 14,
   color: 'blue',
   marginLeft:7
   
  },
  button: {
    width: "80%",
    backgroundColor:"#d39e00",
    borderRadius: 25,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 10 
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderColor: "#d39e00",
    borderWidth:2
  },
  modalView: {
    width: '100%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007aff',
    paddingVertical: 10,
    textAlign: 'center',
  },
});
 
export default FileUpload;

