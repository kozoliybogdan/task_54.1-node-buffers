console.log('#54. JavaScript homework example file')

/*
 * #1
 * isDebugMode
 */

const isDebugMode = () => {
    const isDebug = process.env.NODE_ENV === 'development'

    console.log('NODE_ENV:', process.env.NODE_ENV)
    console.log('Debug mode:', isDebug)

    return isDebug
}

/*
 * #2
 * Encode / Decode functions
 */

// Encode arguments to Base64
const encodeToBase64 = (...args) => {
    try {
        const combinedString = args.join(':')
        const encoded = Buffer.from(combinedString, 'utf8').toString('base64')

        console.log('Base64 encoded:', encoded)
        return encoded
    } catch (error) {
        console.error('Error encoding to Base64:', error.message)
        throw error
    }
}

// Encode arguments to Hex
const encodeToHex = (...args) => {
    try {
        const combinedString = args.join(':')
        const encoded = Buffer.from(combinedString, 'utf8').toString('hex')

        console.log('Hex encoded:', encoded)
        return encoded
    } catch (error) {
        console.error('Error encoding to Hex:', error.message)
        throw error
    }
}

// Decode Base64 string
const decodeFromBase64 = (base64String) => {
    try {
        const decoded = Buffer.from(base64String, 'base64').toString('utf8')

        console.log('Base64 decoded:', decoded)
        return decoded
    } catch (error) {
        console.error('Error decoding from Base64:', error.message)
        throw error
    }
}

// Decode Hex string
const decodeFromHex = (hexString) => {
    try {
        const decoded = Buffer.from(hexString, 'hex').toString('utf8')

        console.log('Hex decoded:', decoded)
        return decoded
    } catch (error) {
        console.error('Error decoding from Hex:', error.message)
        throw error
    }
}

/*
 * #3
 * Safe decode functions with validation
 */

// Safe Base64 decode
const safeDecodeFromBase64 = (base64String) => {
    const base64Regex =
        /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/

    try {
        if (!base64Regex.test(base64String)) {
            throw new Error('Invalid base64 string')
        }

        const decoded = Buffer.from(base64String, 'base64').toString('utf8')
        console.log('Safe Base64 decoded:', decoded)

        return decoded
    } catch (error) {
        console.error(error.message)
        throw error
    }
}

// Safe Hex decode
const safeDecodeFromHex = (hexString) => {
    const hexRegex = /^[0-9a-fA-F]+$/

    try {
        if (!hexRegex.test(hexString) || hexString.length % 2 !== 0) {
            throw new Error('Invalid hex string')
        }

        const decoded = Buffer.from(hexString, 'hex').toString('utf8')
        console.log('Safe Hex decoded:', decoded)

        return decoded
    } catch (error) {
        console.error(error.message)
        throw error
    }
}

/*
 * Exports
 */

export {
    isDebugMode,
    encodeToBase64,
    encodeToHex,
    decodeFromBase64,
    decodeFromHex,
    safeDecodeFromBase64,
    safeDecodeFromHex,
}