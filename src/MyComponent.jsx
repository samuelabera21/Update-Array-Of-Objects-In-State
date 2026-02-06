// Importing useState hook from React
import { useState } from "react"

function MyComponent() {

  // cars → array of objects (each object represents one car)
  // setCars → function to update the cars array
  const [cars, setCars] = useState([]);

  // State for car year
  // Default value uses current year dynamically
  const [carYear, setCarYear] = useState(new Date().getFullYear()); // to get real date here

  // State for car make (brand)
  const [carMake, setCarMake] = useState("");

  // State for car model
  const [carModel, setcarModel] = useState("");

  // This function runs when the "Add Car" button is clicked
  // It adds a NEW object into the cars array
  function handleAddCAr(){

    // Create a new car object using current state values
    const newCar = {
      year: carYear,
      make: carMake, 
      model: carModel
    }
  
    // Update cars array using updater function
    // c represents the PREVIOUS state (latest, safe version)
    // Spread operator keeps old cars and adds newCar at the end
    setCars(c => [...c , newCar])

    // Reset input fields after adding a car
    setCarYear(new Date().getFullYear());
    setCarMake("")
    setcarModel("")
  }

  // Removes a car object from array using its index
  function handleRemoveCar(index){

    // filter() creates a NEW array
    // "_" means we ignore the object itself
    // i !== index keeps all cars except the clicked one
    setCars(c => c.filter((_ , i) => i !== index))
  }

  // Updates year state when number input changes
  function handleYearChange(event){
    setCarYear(event.target.value)
  }

  // Updates make state when text input changes
  function handleMakeChange(event){
    setCarMake(event.target.value)
  }

  // Updates model state when text input changes
  function handleModelChange(event){
    setcarModel(event.target.value)
  }

  return (
    <div>

      <h2>List of Car objects</h2>

      {/* Rendering array of car objects */}
      <ul>
        {cars.map((car,index) => 
          // Each list item represents one car object
          // Clicking removes the car from the array
          <li key={index} onClick={() => handleRemoveCar(index)}>
            {car.year} {car.make} {car.model}
          </li>
        )}
      </ul>

      {/* Controlled inputs */}
      <input type="number" value={carYear} onChange={handleYearChange}/><br />
      <input
        type="text"
        value={carMake}
        onChange={handleMakeChange}
        placeholder="enter the car make"
      /><br />
      <input
        type="text"
        value={carModel}
        onChange={handleModelChange}
        placeholder="enter the car model"
      /><br />

      {/* Button adds a new car object */}
      <button onClick={handleAddCAr}>Add Car</button>

    </div>
  )
}

// Exporting component
export default MyComponent
