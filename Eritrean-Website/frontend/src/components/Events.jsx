import "../styles/Events.css";
import { FaCalendarAlt, FaRegCalendar } from "react-icons/fa";

export default function Events() {
  const handleFilter = () => {};

  const clearFilter = () => {};
  return (
    <div className="events-container">
      <header>
        <h2>Community Events</h2>
        <p>
          Stay connected with upcoming gatherings, cultural celebrations,
          <br /> and community programs.
        </p>
      </header>
      <div className="banner"></div>
      <main>
        <section className="filter">
          <header>
            <FaCalendarAlt />
            <h4>Filter Events</h4>
          </header>
          <label for="date">Date</label>
          <input id="date" type="date"></input>
          <label>Category</label>
          <div className="category-wrapper">
            <select>
              <option value="">All Categories</option>
              <option value="cultural">Cultural Celebrations</option>
              <option value="community">Community Gatherings</option>
              <option value="food">Food & Festivals</option>
              <option value="youth">Youth Events</option>
              <option value="educational">Educational Events</option>
              <option value="sports">Sports & Recreation</option>
              <option value="fundraising">Fundraisers</option>
            </select>
          </div>
          <button className="apply_filter" onClick={handleFilter}>
            Apply Filters
          </button>
          <button className="clear_filter" onClick={clearFilter}>
            Clear
          </button>
        </section>
      </main>
    </div>
  );
}
