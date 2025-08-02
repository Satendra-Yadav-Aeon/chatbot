import RNFS from 'react-native-fs';
import { Platform } from 'react-native';

export const loadPdfContext = async () => {
  try {
    const path = Platform.OS === 'android'
      ? 'oci-faq.txt' // In android/assets
      : `${RNFS.MainBundlePath}/oci-faq.txt`; // iOS bundle

    const content = await RNFS.readFileAssets(path, 'utf8');
    return content;
  } catch (error) {
    console.error('Failed to load PDF content:', error);
    return '';
  }
};
