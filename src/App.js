import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './styles/app.css';

function App() {
  return (
    <div className="app-shell">
      <PipelineToolbar />

      <div className="app-main">
        <PipelineUI />
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
