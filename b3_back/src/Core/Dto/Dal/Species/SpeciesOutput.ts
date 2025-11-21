
export class SpeciesOutput {    
        private _id: string;
        private _authorId: string;
        private _name: string;
        private _createdAt: Date;
    
        public constructor(id: string, authId: string, name: string, createdAt: Date){        
            this._id = id;
            this._authorId = authId;
            this._name = name;
            this._createdAt = createdAt;
        }
    
        public get id(){
            return this._id;
        }
        public get authorId(){
            return this._authorId;
        }
        public get name(){
            return this._name;
        }
        public get createdAt(){
            return this._createdAt;
        }
}
 