import React, { useState, useMemo } from "react";
import "./TravelBookingWidget.css";

const TABS = [
  { id: "flights", label: "✈ Flights" },
  { id: "hotels", label: "🛏 Hotels" },
  { id: "holidays", label: "☂ Holidays" },
  { id: "itinerary", label: "♟ Itinerary" },
  { id: "bus", label: "▣ Bus" },
];

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const todayISO = () => new Date().toLocaleDateString("en-CA");

const INITIAL = {
  departure: "",
  destination: "",
  departure_date: "",
  return_date: "",
  adults: "1",
  children: "0",
  infants: "0",
  travel_class: "economy",
  hotel_destination: "",
  hotel_rooms: "1",
  check_in: "",
  check_out: "",
  hotel_adults: "1",
  hotel_children: "0",
  holiday_from: "",
  holiday_destination: "",
  holiday_date: "",
  holiday_duration: "3",
  itinerary_from: "",
  itinerary_destination: "",
  itinerary_start: "",
  itinerary_end: "",
  bus_from: "",
  bus_to: "",
  bus_date: "",
  bus_passengers: "1",
};

export default function TravelBookingWidget() {
  const [activeTab, setActiveTab] = useState("flights");
  const [tripType, setTripType] = useState("round_trip");
  const [fare, setFare] = useState("normal");
  const [values, setValues] = useState(INITIAL);

  const minDate = useMemo(() => todayISO(), []);
  const isRoundTrip = tripType === "round_trip";

  const set = (name) => (e) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  // Clear the end date if the new start date passes it
  const linkDates = (startKey, endKey) => (e) => {
    const start = e.target.value;
    setValues((v) => ({
      ...v,
      [startKey]: start,
      [endKey]: v[endKey] && start && v[endKey] < start ? "" : v[endKey],
    }));
  };

  const endMin = (startKey) => values[startKey] || minDate;

  const handleSubmit = (formId) => (e) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;

    const payload = { ...values, form: formId };
    if (formId === "flights") {
      payload.flight_trip_type = tripType;
      payload.flight_fare = fare;
    }
    console.log("Travel booking request:", payload);
    alert(
      `Your ${formId} search form is ready. Connect your booking API to perform a real search.`
    );
  };

  return (
    <div className="travel-booking-widget">
      <div className="travel-booking-tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`travel-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="travel-booking-panel">
        {activeTab === "flights" && (
          <form className="travel-form active" onSubmit={handleSubmit("flights")}>
            <label className="travel-section-label">Select Trip Type</label>
            <div className="travel-radio-group">
              {[
                ["one_way", "One way"],
                ["round_trip", "Round Trip"],
                ["multi_city", "Multi Trip"],
              ].map(([val, label]) => (
                <label key={val}>
                  <input
                    type="radio"
                    name="flight_trip_type"
                    value={val}
                    checked={tripType === val}
                    onChange={() => setTripType(val)}
                  />
                  {label}
                </label>
              ))}
            </div>

            <div className="travel-fields-grid">
              <input type="text" name="departure" placeholder="Depart From" aria-label="Departure city"
                value={values.departure} onChange={set("departure")} required />
              <input type="text" name="destination" placeholder="Going to" aria-label="Destination city"
                value={values.destination} onChange={set("destination")} required />
              <input type="date" name="departure_date" aria-label="Departure date" min={minDate}
                value={values.departure_date} onChange={linkDates("departure_date", "return_date")} required />
              <input type="date" name="return_date" aria-label="Return date"
                min={endMin("departure_date")} value={values.return_date} onChange={set("return_date")}
                disabled={!isRoundTrip} required={isRoundTrip}
                style={{ opacity: isRoundTrip ? 1 : 0.55 }} />
            </div>

            <div className="travel-passenger-grid">
              <select name="adults" aria-label="Adults" value={values.adults} onChange={set("adults")}>
                {range(1, 9).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Adult" : "Adults"}</option>
                ))}
              </select>
              <select name="children" aria-label="Children" value={values.children} onChange={set("children")}>
                {range(0, 4).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Child" : "Children"}</option>
                ))}
              </select>
              <select name="infants" aria-label="Infants" value={values.infants} onChange={set("infants")}>
                {range(0, 3).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Infant" : "Infants"}</option>
                ))}
              </select>
              <select name="travel_class" aria-label="Travel class" value={values.travel_class} onChange={set("travel_class")}>
                <option value="economy">Economy</option>
                <option value="premium_economy">Premium Economy</option>
                <option value="business">Business</option>
                <option value="first">First Class</option>
              </select>
            </div>

            <div className="travel-radio-group travel-fare-group">
              {[
                ["normal", "Normal Fare"],
                ["lcc", "Special Return Fare (LCC)"],
                ["gds", "GDS Special Return Fare"],
              ].map(([val, label]) => (
                <label key={val}>
                  <input type="radio" name="flight_fare" value={val}
                    checked={fare === val} onChange={() => setFare(val)} />
                  {label}
                </label>
              ))}
            </div>

            <div className="travel-form-actions">
              <button type="submit" className="travel-search-button">Search Flights</button>
            </div>
          </form>
        )}

        {activeTab === "hotels" && (
          <form className="travel-form active" onSubmit={handleSubmit("hotels")}>
            <div className="travel-fields-grid">
              <input type="text" name="hotel_destination" placeholder="City or Hotel" aria-label="Hotel destination"
                value={values.hotel_destination} onChange={set("hotel_destination")} required />
              <select name="hotel_rooms" aria-label="Rooms" value={values.hotel_rooms} onChange={set("hotel_rooms")}>
                {range(1, 4).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Room" : "Rooms"}</option>
                ))}
              </select>
              <input type="date" name="check_in" aria-label="Check-in date" min={minDate}
                value={values.check_in} onChange={linkDates("check_in", "check_out")} required />
              <input type="date" name="check_out" aria-label="Check-out date" min={endMin("check_in")}
                value={values.check_out} onChange={set("check_out")} required />
            </div>
            <div className="travel-fields-grid travel-hotel-guests">
              <select name="hotel_adults" aria-label="Hotel adults" value={values.hotel_adults} onChange={set("hotel_adults")}>
                {range(1, 4).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Adult" : "Adults"}</option>
                ))}
              </select>
              <select name="hotel_children" aria-label="Hotel children" value={values.hotel_children} onChange={set("hotel_children")}>
                {range(0, 3).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Child" : "Children"}</option>
                ))}
              </select>
            </div>
            <div className="travel-form-actions">
              <button type="submit" className="travel-search-button">Search Hotels</button>
            </div>
          </form>
        )}

        {activeTab === "holidays" && (
          <form className="travel-form active" onSubmit={handleSubmit("holidays")}>
            <div className="travel-fields-grid">
              <input type="text" name="holiday_from" placeholder="Departure City"
                value={values.holiday_from} onChange={set("holiday_from")} required />
              <input type="text" name="holiday_destination" placeholder="Holiday Destination"
                value={values.holiday_destination} onChange={set("holiday_destination")} required />
              <input type="date" name="holiday_date" aria-label="Holiday start date" min={minDate}
                value={values.holiday_date} onChange={set("holiday_date")} required />
              <select name="holiday_duration" aria-label="Holiday duration"
                value={values.holiday_duration} onChange={set("holiday_duration")}>
                {[3, 5, 7, 10, 14].map((n) => (
                  <option key={n} value={n}>{n} Days</option>
                ))}
              </select>
            </div>
            <div className="travel-form-actions">
              <button type="submit" className="travel-search-button">Explore Holidays</button>
            </div>
          </form>
        )}

        {activeTab === "itinerary" && (
          <form className="travel-form active" onSubmit={handleSubmit("itinerary")}>
            <div className="travel-fields-grid">
              <input type="text" name="itinerary_from" placeholder="Starting City"
                value={values.itinerary_from} onChange={set("itinerary_from")} required />
              <input type="text" name="itinerary_destination" placeholder="Destination"
                value={values.itinerary_destination} onChange={set("itinerary_destination")} required />
              <input type="date" name="itinerary_start" aria-label="Trip start date" min={minDate}
                value={values.itinerary_start} onChange={linkDates("itinerary_start", "itinerary_end")} required />
              <input type="date" name="itinerary_end" aria-label="Trip end date" min={endMin("itinerary_start")}
                value={values.itinerary_end} onChange={set("itinerary_end")} required />
            </div>
            <div className="travel-form-actions">
              <button type="submit" className="travel-search-button">Plan My Trip</button>
            </div>
          </form>
        )}

        {activeTab === "bus" && (
          <form className="travel-form active" onSubmit={handleSubmit("bus")}>
            <div className="travel-fields-grid">
              <input type="text" name="bus_from" placeholder="From City"
                value={values.bus_from} onChange={set("bus_from")} required />
              <input type="text" name="bus_to" placeholder="To City"
                value={values.bus_to} onChange={set("bus_to")} required />
              <input type="date" name="bus_date" aria-label="Bus travel date" min={minDate}
                value={values.bus_date} onChange={set("bus_date")} required />
              <select name="bus_passengers" aria-label="Bus passengers" value={values.bus_passengers} onChange={set("bus_passengers")}>
                {range(1, 5).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Passenger" : "Passengers"}</option>
                ))}
              </select>
            </div>
            <div className="travel-form-actions">
              <button type="submit" className="travel-search-button">Search Buses</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
