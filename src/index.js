import {
    isDebugMode,
    encodeToBase64,
    encodeToHex,
    decodeFromBase64,
    decodeFromHex,
    safeDecodeFromBase64,
    safeDecodeFromHex,
} from "./homework.js"

process.env.NODE_ENV = "development"
isDebugMode()

const base64 = encodeToBase64("john@email.com", "123", "extraData")
const hex = encodeToHex("john@email.com", "123", "extraData")

console.log("Decoded base64:", decodeFromBase64(base64))
console.log("Decoded hex:", decodeFromHex(hex))

console.log("Safe decoded base64:", safeDecodeFromBase64(base64))
console.log("Safe decoded hex:", safeDecodeFromHex(hex))