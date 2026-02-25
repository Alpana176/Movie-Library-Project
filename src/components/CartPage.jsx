import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useMovies } from "../contexts/MovieContext";
import { useNavigate } from "react-router-dom";
import MovieCard from "./MovieCard";
import Navbar from "./Navbar";      // ✅ 1. Import Navbar
import MovieModal from "./MovieModal"; // ✅ 2. Import Modal (to view details)
import "../styles/formStyles.css";

export default function CartPage() {
  const { user } = useAuth();
  const { cart, movies } = useMovies();
  const navigate = useNavigate();
  
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  // ✅ State for Movie Details Modal
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Map cart IDs to actual movie objects
  const cartMovies = movies.filter((m) => cart.includes(m.id));

  function handlePayment() {
    if (!user) {
      navigate("/login");
      return;
    }
    setShowPaymentModal(true);
  }

  return (
    <div>
      {/* ✅ 3. Render Navbar at the top */}
      <Navbar />

      <div className="page">
        <h2 className="text-light">Your Cart</h2>

        {/* Show cart items */}
        {cartMovies.length > 0 ? (
          <div className="grid">
            {cartMovies.map((movie) => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                // ✅ 4. Pass the function so clicking a card opens the popup
                onOpen={setSelectedMovie} 
              />
            ))}
          </div>
        ) : (
          <p className="text-light">Your cart is empty.</p>
        )}

        {/* Make Payment Button */}
        {cartMovies.length > 0 && (
          <button className="custom-btn mt-3" onClick={handlePayment}>
            Make Payment
          </button>
        )}

        {/* Payment Success Modal */}
        {showPaymentModal && (
          <div
            className="modal-backdrop"
            onClick={() => setShowPaymentModal(false)}
          >
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <button
                className="close"
                onClick={() => setShowPaymentModal(false)}
              >
                ✕
              </button>
              <div className="modal-body d-flex align-items-center justify-content-center">
                <h3 className="text-light">✅ Your payment is successful!</h3>
              </div>
            </div>
          </div>
        )}

        {/* ✅ 5. Render Movie Details Modal */}
        {selectedMovie && (
          <MovieModal 
            movie={selectedMovie} 
            onClose={() => setSelectedMovie(null)} 
          />
        )}
      </div>
    </div>
  );
}