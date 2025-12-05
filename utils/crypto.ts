
// Assuming CryptoJS is loaded via CDN in index.html to avoid dependency issues in this environment
// We declare it here to satisfy TypeScript
declare const CryptoJS: any;

export const encryptMemory = (text: string, key: string): string => {
  try {
    return CryptoJS.AES.encrypt(text, key).toString();
  } catch (e) {
    console.error("Encryption failed", e);
    return "";
  }
};

export const decryptMemory = (cipherText: string, key: string): string => {
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, key);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    return originalText;
  } catch (e) {
    console.error("Decryption failed", e);
    return "";
  }
};

export const encodePayload = (encryptedText: string): string => {
  // Use standard Base64 encoding first
  const base64 = btoa(encryptedText);
  // Make URL safe: + -> -, / -> _, remove = padding
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

export const decodePayload = (safeBase64: string): string => {
  try {
    // Restore Base64: - -> +, _ -> /
    let base64 = safeBase64.replace(/-/g, '+').replace(/_/g, '/');
    // Add padding back if needed
    while (base64.length % 4) {
      base64 += '=';
    }
    return atob(base64);
  } catch (e) {
    console.error("Payload decode failed", e);
    return "";
  }
};
