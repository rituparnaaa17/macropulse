import { useState } from 'react';

const AlertBar = () => {
  const [alert, setAlert] = useState(null);

  // TODO: Integrate with API errors or news alerts

  if (!alert) return null;

  return (
    <section className="mx-4 mt-2 p-3 bg-yellow-900 border border-yellow-700 rounded-lg text-yellow-200">
      {alert}
    </section>
  );
};

export default AlertBar;
