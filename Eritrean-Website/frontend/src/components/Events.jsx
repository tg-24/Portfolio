import "../styles/Events.css";
import { FaCalendarAlt, FaRegCalendar } from "react-icons/fa";

export default function Events() {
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
          <label>Date</label>
          <input type="date"></input>
          <label>Category</label>
          <select>
            <option></option>
          </select>
        </section>
      </main>
    </div>
  );
}
