import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import DishCard from "./DishCard";
import { getAllDishes, toggleDishStatus } from "../services/dishService";
import "../styles/Dashboard.css";

function Dashboard() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDishes = async () => {
    try {
      const response = await getAllDishes();
      setDishes(response.data);
    } catch (error) {
      console.error("Error fetching dishes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDishes();
  }, []);

  const handleToggle = async (dishId) => {
    try {
      await toggleDishStatus(dishId);
      loadDishes();
    } catch (error) {
      console.error("Toggle failed:", error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">

        {loading ? (
          <h2>Loading...</h2>
        ) : (
          dishes.map((dish) => (
            <DishCard
              key={dish.dishId}
              dish={dish}
              onToggle={handleToggle}
            />
          ))
        )}

      </div>
    </>
  );
}

export default Dashboard;