class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName
    this.lastName = _lastName
    this.age = _age
    this.location = _location
  }
  getDettagli = function () {
    return `${this.firstName} ${this.lastName} ha ${this.age} anni`
  }
  getConfronto = function (userA, userB) {
    if (userA.age > userB.age) {
      return `${userA.firstName} é piú vecchio di ${userB.firstName}`
    } else if (userA.age === userB.age) {
      return `${userB.firstName} e ${userA.firstName} hanno la stessa etá`
    } else {
      return `${userB.firstName} é piú vecchio di ${userA.firstName}`
    }
  }
}
const Andrea = new User("Andrea", "Pascarella", 25, "Treglio")
console.log("Andrea", Andrea)
console.log(Andrea.getDettagli())

const Gianluigi = new User("Gianluigi", "Buffon", 57, "Carrara")
console.log("Gianluigi", Gianluigi)

console.log(Andrea.getConfronto(Andrea, Gianluigi))

class Pet {
  constructor(_petName, _ownerName, _species, _breed) {
    this.petName = _petName
    this.ownerName = _ownerName
    this.species = _species
    this.breed = _breed
  }
  confronto = function (owner) {
    if (this.ownerName.toLowerCase() === owner.ownerName.toLowerCase()) {
      console.log(`Il proprietario ${this.ownerName} é lo stesso`)
    } else {
      console.log("Il proprietario non é lo stesso")
    }
  }
}

const petNameInput = document.getElementById("petName")
const ownerNameInput = document.getElementById("ownerName")
const speciesInput = document.getElementById("species")
const breedInput = document.getElementById("breed")

const pets = []

const form = document.getElementById("form")
form.addEventListener("submit", (e) => {
  e.preventDefault()
  const petName = petNameInput.value
  const ownerName = ownerNameInput.value
  const species = speciesInput.value
  const breed = breedInput.value
  const arrayExist = pets.some((pet) => {
    pet.ownerName.toLowerCase() === ownerName.toLowerCase()
  })
  const pet = new Pet(petName, ownerName, species, breed)
  pets.push(pet)
  console.log(arrayExist)
  console.log("GENERATO PET", pet)

  console.log(pets)
})
