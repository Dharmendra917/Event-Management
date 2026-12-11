import ImageKit from "imagekit";
import { config } from "./config.js";

// Legacy ImageKit SDK instance.
// For the newer @imagekit/nodejs SDK, use: import ImageKit from "@imagekit/nodejs"
// and call client.files.upload() instead of imagekit.upload().
const imagekit = new ImageKit({
  publicKey: config.imagekitPublicKey,
  privateKey: config.imagekitPrivateKey,
  urlEndpoint: config.imagekitUrlEndpoint,
});

export default imagekit;