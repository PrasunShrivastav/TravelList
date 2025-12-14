import { useState } from "react";
export default function App() {
  const [list, setList] = useState([]);
  function togglePackedStatus(id) {
    setList(
      list.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  function handleDelete(id) {
    setList((list) => list.filter((items) => items.id !== id));
  }
  function handleClearList() {
    const confirm = window.confirm(
      "Are you sure you want to delete all items in the list ?"
    );
    if (confirm) setList([]);
  }
  return (
    <div>
      <Header />
      <Form setList={setList} />
      <List
        list={list}
        setList={setList}
        handleClearList={handleClearList}
        togglePackedStatus={togglePackedStatus}
        handleDelete={handleDelete}
      />
      <Footer list={list} />
    </div>
  );
}
function Header() {
  return <h1> ✈️ Travel List 🧳</h1>;
}
function Form({ setList }) {
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (!description) return;
    const newItem = {
      quantity,
      description,
      id: Date.now().toString(36) + Math.random().toString(36).substring(2),
      packed: false,
    };
    setList((item) => [...item, newItem]);
    setDescription("");
    setQuantity(1);
  }
  return (
    <form className="add-form" onSubmit={handleSubmit}>
      What item do you want to add to the list ?
      <select
        id="quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((number) => (
          <option value={number} key={number}>
            {number}
          </option>
        ))}
      </select>
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
function List({
  list,
  setList,
  handleClearList,
  togglePackedStatus,
  handleDelete,
}) {
  const [sortType, setSortType] = useState("input");
  let sortedList;
  if (sortType === "input") sortedList = list;
  if (sortType === "description")
    sortedList = list
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (sortType === "status")
    sortedList = list
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  if (sortType === "quantity")
    sortedList = list
      .slice()
      .sort((a, b) => Number(b.quantity) - Number(a.quantity));
  return (
    <div className="list">
      <ul>
        {sortedList.map((item) => (
          <Item
            item={item}
            handleDelete={handleDelete}
            togglePackedStatus={togglePackedStatus}
            key={item.id}
          />
        ))}
      </ul>
      <div className="actions">
        <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="status">Sort by packed status</option>
          <option value="quantity">Sort by quantity</option>
        </select>
        <button onClick={handleClearList}>Clear List</button>
      </div>
    </div>
  );
}
function Item({ item, handleDelete, togglePackedStatus }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => {
          togglePackedStatus(item.id);
        }}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => handleDelete(item.id)}>❌</button>
    </li>
  );
}
function Footer({ list }) {
  const totalItems = list.length;
  if (!totalItems) {
    return (
      <footer className="stats">
        <em>Start adding some items to your Packing list 🧳</em>
      </footer>
    );
  }
  const packedItems = list.filter((items) => items.packed).length;
  return (
    <footer className="stats">
      <em>
        {packedItems / totalItems === 1
          ? "You are ready for the trip ✈️"
          : `You have currently packed ${packedItems} items out of ${totalItems} items
        on your packing list (${
          isNaN((packedItems / totalItems) * 100)
            ? "0"
            : Math.round((packedItems / totalItems) * 100)
        }%)`}
      </em>
    </footer>
  );
}
