export  class InvalideDataException extends Error {
    public statusCode: number = 400;
    public status: string = "fail";

    constructor(msg: string) {
        super(`Invalide Data: ${msg}`)
    }

}