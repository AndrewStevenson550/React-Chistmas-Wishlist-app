import "./styles/wishlist.css";
import { useState } from "react";
 
const Wishlist = () => {
    // 1. State Declaration: Define all state variables at the top.
    const [gift, setGift] = useState("");
    const [items, setItems] = useState([]);

    // Function to capture input changes as the user types
    function handleChange(e) {
        setGift(e.target.value);
    }

    // Function to handle button click and add the new item to the list
    function setItem() {
        // Prevent adding empty strings
        if (gift.trim() === "") {
            return; 
        }

        // 2. Correct Array Update: 
        // Use the functional form of setState to access the current (prevItems) state
        // and create a new array by spreading the old items and adding the new 'gift'.
        setItems((prevItems) => [...prevItems, gift]);

        // 3. Clear the input field for the next entry
        setGift("");
    }

    return (
        <div className="wishlist-content">
            <h2>Add your items here!</h2>
            
            <div className="add-cont-btn">
                {/* The input value is controlled by the 'gift' state */}
                <input 
                    placeholder="Put Gift Here" 
                    className="input" 
                    onChange={handleChange} 
                    value={gift} // This makes the input "controlled" by the state
                />
                <button 
                    className="cont-btn" 
                    onClick={setItem}
                >
                    <b>Add Content Here.</b>
                </button>
            </div>

            <hr />

            {/* 4. Display the List: Map over the 'items' state array */}
            <div className="gift-list-display">
                <h3>My Current Wishlist:</h3>
                
                {items.length === 0 ? (
                    <p>Your wishlist is empty!</p>
                ) : (
                    <ul>
                        {/* Map generates a list item (<li>) for every item in the array */}
                        {items.map((item, index) => (
                            // 'key' is required for list elements in React
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Wishlist;