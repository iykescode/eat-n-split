import {useState} from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function Button({ onClick, children }) {
    return <button onClick={onClick} className="button">{children}</button>;
}

function App() {
    const [showAddFriend, setShowAddFriend] = useState(false);
    const [friends, setFriends] = useState(initialFriends);
    const [selectedFriend, setSelectedFriend] = useState(null);

    function handleShowFriend() {
        setShowAddFriend((show) => !show);
        setSelectedFriend(null)
    }

    function handleAddFriend(friend) {
        setFriends((friends) => [...friends, friend]);
        setShowAddFriend(false);
    }

    function handleSelectFriend(friend) {
        setSelectedFriend((selected) => selected?.id === friend.id ? null : friend)
        setShowAddFriend(false);
    }

    function handleSplitBill(value) {
        setFriends((friends) =>
            friends.map((friend) => friend.id === selectedFriend.id ? {...friend, balance: friend.balance + value} : friend));

        setSelectedFriend(null);
    }

      return (
          <div className="app">
            <div className="sidebar">
              <FriendList friends={friends} selectedFriend={selectedFriend} onSelectFriend={handleSelectFriend} />
                {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}
                <Button onClick={handleShowFriend}>
                    {!showAddFriend ? "Add friend" : "Close"}
                </Button>
            </div>

              { selectedFriend && <FormSplitBill friend={selectedFriend} onSplitBill={handleSplitBill} /> }
          </div>
      );
}

function FriendList({ friends, onSelectFriend, selectedFriend }) {
    return (
      <ul>
        {friends.map((friend) => (
            <Friend friend={friend} key={friend.id} selectFriend={onSelectFriend} selectedFriend={selectedFriend} />
        ))}
      </ul>
  );
}

function Friend({ friend, selectFriend, selectedFriend }) {
    const isSelected = selectedFriend?.id === friend.id;

  return (
      <li className={isSelected ? "selected" : ""}>
        <img src={friend.image} alt={friend.name} />
        <h3>{friend.name}</h3>

          {
              friend.balance < 0 && (
                  <p className="red">
                      You owe {friend.name} ${Math.abs(friend.balance)}
                  </p>
              )
          }

          {
              friend.balance > 0 && (
                  <p className="green">
                      {friend.name} owes you ${Math.abs(friend.balance)}
                  </p>
              )
          }

          {
              friend.balance === 0 && (
                  <p>
                      You and {friend.name} are even
                  </p>
              )
          }

          <Button onClick={() => selectFriend(friend)}>{isSelected ? "Close" : "Select"}</Button>
      </li>
  );
}

function FormAddFriend({ onAddFriend }) {
    const [name, setName] = useState("");
    const [image, setImage] = useState("https://i.pravatar.cc/48");

    function handleSubmit(e) {
        e.preventDefault();

        if(!name || !image) return;

        const id = crypto.randomUUID();
        const newFriend = {
            id,
            name,
            image: `${image}?=${id}`,
            balance: 0,
        };

        onAddFriend(newFriend);

        setName("");
        setImage("https://i.pravatar.cc/48");
    }

    return (
        <form onSubmit={handleSubmit} className="form-add-friend">
            <label>👬Friend Name</label>
            <input type="text" placeholder="input friend name" value={name} onChange={(e) => setName(e.target.value)} />
            <label>🌄Image URL</label>
            <input type="text" placeholder="input image url" value={image} onChange={(e) => setImage(e.target.value)} />
            <Button>Add</Button>
        </form>
    )
}

function FormSplitBill({ friend, onSplitBill }) {
    const [bill, setBill] = useState("");
    const [paidByUser, setPaidByUser] = useState("");
    const paidByFriend = bill ? bill - paidByUser : "";
    const [whoisPaying, setWhoisPaying] = useState("user");

    function handleSubmit(e) {
        e.preventDefault();

        if(!bill || !paidByUser) return;

        onSplitBill(whoisPaying === "user" ? paidByFriend : -paidByFriend);
    }

    return (
        <form className="form-split-bill" onSubmit={handleSubmit}>
            <h2>Split a bill with {friend.name}</h2>

            <label>💰Bill value</label>
            <input
                type="text"
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
            />

            <label>🧍🏽‍♂️Your expense</label>
            <input
                type="text"
                value={paidByUser}
                onChange={(e) => setPaidByUser(Number(e.target.value) > bill ? paidByUser : Number(e.target.value))}
            />

            <label>👬{friend.name}'s expense</label>
            <input
                type="text"
                value={paidByFriend}
                disabled
            />

            <label>🤑Who's paying the bill?</label>
            <select
                value={whoisPaying}
                onChange={(e) => setWhoisPaying(e.target.value)}
            >
                <option value="user">You</option>
                <option value="friend">{friend.name}</option>
            </select>

            <Button>Add</Button>
        </form>
    );
}

export default App;
