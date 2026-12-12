import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Quiz from "./pages/Quiz.jsx";
import Why from "./pages/lessons/Why.jsx";
import Definition from "./pages/lessons/Definition.jsx";
import Subtree from "./pages/lessons/Subtree.jsx";
import Skew from "./pages/lessons/Skew.jsx";
import Unique from "./pages/lessons/Unique.jsx";
import Inorder from "./pages/lessons/Inorder.jsx";
import Search from "./pages/lessons/Search.jsx";
import Missing from "./pages/lessons/Missing.jsx";
import MinMax from "./pages/lessons/MinMax.jsx";
import Insert from "./pages/lessons/Insert.jsx";
import Repeat from "./pages/lessons/Repeat.jsx";
import Delete from "./pages/lessons/Delete.jsx";
import DeleteOne from "./pages/lessons/DeleteOne.jsx";
import DeleteTwo from "./pages/lessons/DeleteTwo.jsx";
import Height from "./pages/lessons/Height.jsx";
import Cost from "./pages/lessons/Cost.jsx";
import Average from "./pages/lessons/Average.jsx";
import Proof from "./pages/lessons/Proof.jsx";
import Practice from "./pages/lessons/Practice.jsx";
import Playground from "./pages/lessons/Playground.jsx";
import Uses from "./pages/lessons/Uses.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/lesson/why" element={<Why />} />
      <Route path="/lesson/definition" element={<Definition />} />
      <Route path="/lesson/subtree" element={<Subtree />} />
      <Route path="/lesson/skew" element={<Skew />} />
      <Route path="/lesson/unique" element={<Unique />} />
      <Route path="/lesson/inorder" element={<Inorder />} />
      <Route path="/lesson/search" element={<Search />} />
      <Route path="/lesson/missing" element={<Missing />} />
      <Route path="/lesson/minmax" element={<MinMax />} />
      <Route path="/lesson/insert" element={<Insert />} />
      <Route path="/lesson/repeat" element={<Repeat />} />
      <Route path="/lesson/delete" element={<Delete />} />
      <Route path="/lesson/delete-one" element={<DeleteOne />} />
      <Route path="/lesson/delete-two" element={<DeleteTwo />} />
      <Route path="/lesson/height" element={<Height />} />
      <Route path="/lesson/cost" element={<Cost />} />
      <Route path="/lesson/average" element={<Average />} />
      <Route path="/lesson/proof" element={<Proof />} />
      <Route path="/lesson/practice" element={<Practice />} />
      <Route path="/lesson/playground" element={<Playground />} />
      <Route path="/lesson/uses" element={<Uses />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
