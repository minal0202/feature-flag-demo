import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [featureFlags, setFeatureFlags] = useState({});

  useEffect(() => {
    axios
      .get(
        `http://localhost:3001/api/feature-flags/${process.env.REACT_APP_ENVIRONMENT}/${process.env.REACT_APP_PROJECT}`,
      )
      .then((response) => {
        setFeatureFlags(response.data);
      })
      .catch((error) => {
        console.error("Error fetching feature flags:", error);
      });
  }, []);

  return (
    <div className="App">
      {featureFlags.newUi ? (
        <h1>New UI is enabled!</h1>
      ) : (
        <h1>New UI is disabled.</h1>
      )}
      {featureFlags.betaFeature ? (
        <p>Beta feature is enabled!</p>
      ) : (
        <p>Beta feature is disabled.</p>
      )}
    </div>
  );
}

export default App;
