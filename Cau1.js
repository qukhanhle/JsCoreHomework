class Pet {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }

    introduce() {
        console.log(`Tôi tên là ${this.name}.`);
    }

    talk(sound) {
        console.log(sound);
    }
}

class Dog extends Pet {
    constructor(name, loaiVat) {
        super(name);
        this.loaiVat = loaiVat;
    }

    AnimalType() {
        console.log(`Tôi là động vật ${this.loaiVat}`);
        this.introduce();
        this.talk("Gâu gâu");
    }
}

class Cat extends Pet {
    constructor(name, sound) {
        super(name, sound);
    }

    describe() {
        console.log(`Tên: ${this.name}`);
        console.log(`Tiếng kêu: ${this.sound}`);
    }
}

const dog = new Dog("Bi", "Chó");
dog.AnimalType();

const cat = new Cat("Miu", "Meo meo");
cat.describe();
