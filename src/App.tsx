import './App.css';
import Greeting from './Greeting'; // импортируем наш компонент
import UserCard from './UserCard'; // наш новый компонент
import TaskList from './TaskList'; // наш новый компонент


function App() {
  return (
    <div className="App">
      {/* используем компонент как HTML-тег */}
      <Greeting />
      {/* Используем UserCard и передаём ему props */}
      <UserCard
        name="Иван Иванов"
        role="Администратор"
        avatarUrl="https://encrypted-tbn0.gstatic.com/images?
q=tbn:ANd9GcRfVMhpKmVy_-iwfRLAiNiaDslMa-2oEz7KTw&s"
        isOnline={true}
      />
       <TaskList />
    </div>
  );
}
export default App;
