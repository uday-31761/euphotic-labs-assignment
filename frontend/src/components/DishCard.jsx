import "../styles/DishCard.css";

function DishCard({ dish, onToggle }) {
  return (
    <div className="card">
      <img src={dish.imageUrl} alt={dish.dishName} />

      <h2>{dish.dishName}</h2>

      <p className="status">
        Status
        <span className={dish.isPublished ? "published" : "unpublished"}>
          {dish.isPublished ? "Published" : "Unpublished"}
        </span>
      </p>

      <button onClick={() => onToggle(dish.dishId)}>
        {dish.isPublished ? "Unpublish" : "Publish"}
      </button>
    </div>
  );
}

export default DishCard;
