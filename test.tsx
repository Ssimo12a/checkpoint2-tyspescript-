import React, { FC } from 'react';

/** CODE 1
 * Interface définissant les props du composant Greeting
 * name: nom de l'utilisateur à afficher (chaîne requise)
 */
interface GreetingProps {
  name: string;
}

/**
 * Composant fonctionnel Greeting qui affiche un message de bienvenue
 * @param props - Les propriétés du composant (name obligatoire)
 */
const Greeting: FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name} !</div>;
};

export default Greeting;









/** CODE 2
 * Interface définissant les props du composant Counter (aucune prop requise ici)
 */

import React, { Component } from 'react';

interface CounterProps { }

/**
 * Interface définissant l'état interne du composant Counter
 * count: nombre entier représentant le compteur
 */
interface CounterState {
  count: number;
}

/**
 * Composant classe Counter avec gestion d'état pour un compteur incrémentable
 */
class Counter extends Component<CounterProps, CounterState> {
  // Initialisation de l'état avec type CounterState
  state: CounterState = {
    count: 0
  };

  /**
   * Méthode pour incrémenter le compteur
   * Utilise une arrow function pour préserver le binding 'this'
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * Méthode render qui retourne le JSX du composant
   */
  render(): React.ReactNode {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter; // Correction de "exporter le compteur par défaut"
