import fs from 'fs';
import { importSPKI, CompactEncrypt } from 'jose';



export async function encodeToken(userId: string): Promise<string> {    
    const publicKeyPEM = fs.readFileSync('./key/public.key', 'utf8');
    const publicKey = await importSPKI(publicKeyPEM, 'RSA-OAEP-256');
    
    const payload = new TextEncoder().encode(userId);
    
    const token = await new CompactEncrypt(payload)
        .setProtectedHeader({ alg: 'RSA-OAEP-256', enc: 'A256GCM' })
        .encrypt(publicKey);

    return token; 
}