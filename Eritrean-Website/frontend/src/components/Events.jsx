import { useState, useEffect } from "react";
import "../styles/Events.css";
import { FaCalendar, FaArrowRight, FaLocationDot } from "react-icons/fa6";

export default function Events() {
  const [eventList, setEventList] = useState([]);
  useEffect(() => {
    const getEvents = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/event/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!response.ok) {
          setEventList(null);
          return;
        }
        const events = await response.json();
        for (let i of events.events) {
          i.start_time = new Date(i.start_time);
          i.end_time = new Date(i.end_time);
        }
        setEventList(events.events);
      } catch (error) {
        console.error(error);
      }
    };
    getEvents();
  }, []);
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
            <FaCalendar />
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
        <section className="events">
          <h3>Upcoming Events</h3>
          <div className="events-list">
            {eventList.map((event, val) => (
              <article key={val} className="event-article">
                <div id="event-image">
                  <img
                    src={"http://localhost:8000" + event.image}
                    alt="Not found image"
                  />
                </div>
                <section className="overall-details">
                  <h3 className="event-title">{event.title}</h3>
                  <span>
                    <span className="event-date">
                      {event.start_time.toLocaleTimeString("en-US", {
                        timeStyle: "short",
                      })}
                    </span>
                    <span className="bullet"></span>
                    <span className="event-location">
                      <FaLocationDot className="fa-dot" />
                      {event.location}
                    </span>
                  </span>
                  <p>{event.description}</p>
                </section>
                <button className="view-details">
                  View Details <FaArrowRight />
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
