/*import "./yout.css";
import { useState, useEffect } from "react";
export default function Yout() {
  const [posWidth, setPosWidth] = useState({ x: 0, width: 89 });
  const handleClick = (e) => {
    setPosWidth({
      ...posWidth,
      x: e.target.offsetLeft,
      width: e.target.scrollWidth,
    });
  };  

  return (
    <div className="container">
      <button className="btn btn1" onClick={handleClick}>
        Accueil
      </button>
      <button className="btn btn2" onClick={handleClick}>
        Video
      </button>
      <button className="btn btn3" onClick={handleClick}>
        Shorts
      </button>
      <button className="btn btn4" onClick={handleClick}>
        Playlists
      </button>
      <div
        className="bar"
        style={{
          transform: `translate(${posWidth.x}px)`,
          width: `${posWidth.width}px`,
        }}
      ></div>
    </div>
  );
}

/*  
  import "./yout.css";
import { useState, useEffect } from "react";
export default function Yout() {
  const [posWidth, setPosWidth] = useState({ x: 0, width: 0 });

  useEffect(() => {
    const btn = [...document.querySelectorAll(".btn")];
    btn.forEach((button) => {
      button.addEventListener("click", deplacement);
    });

    function deplacement(e) {
      setPosWidth({
        ...posWidth,
        x: e.target.offsetLeft,
        width: e.target.scrollWidth,
      });
    }
  }, [posWidth]);
  return (
    <div className="container">
      <button className="btn btn1">Accueil</button>
      <button className="btn btn2">Video</button>
      <button className="btn btn3">Shorts</button>
      <button className="btn btn4">Playlists</button>
      <div
        className="bar"
        style={{
          transform: `translate(${posWidth.x}px)`,
          width: `${posWidth.width}px`,
        }}
      ></div>
    </div>
  );
}
*/
import "./yout.css";
import { useState, useEffect, useRef } from "react";

export default function Yout() {
  const [posWidth, setPosWidth] = useState({ x: 0, width: 89 });
  const buttonRefs = useRef([]);

  // Initialiser les refs et définir le premier bouton comme actif au montage
  useEffect(() => {
    if (buttonRefs.current.length > 0) {
      const firstButton = buttonRefs.current[0];
      setPosWidth({
        x: firstButton.offsetLeft,
        width: firstButton.scrollWidth,
      });
    }
  }, []);

  const handleClick = (index) => (e) => {
    const button = buttonRefs.current[index];
    setPosWidth({
      x: button.offsetLeft,
      width: button.scrollWidth,
    });
  };

  return (
    <div className="container">
      {["Accueil", "Video", "Shorts", "Playlists"].map((label, index) => (
        <button
          key={label}
          ref={(el) => (buttonRefs.current[index] = el)}
          className={`btn btn${index + 1}`}
          onClick={handleClick(index)}
        >
          {label}
        </button>
      ))}
      <div
        className="bar"
        style={{
          transform: `translate(${posWidth.x}px)`,
          width: `${posWidth.width}px`,
        }}
      ></div>
    </div>
  );
}

/* Pour bien comprendre


Très bonne question, et c’est **crucial** à bien comprendre quand tu utilises des fonctions dans les props JSX comme `onClick`.

---

## 🎯 Le point clé :

> 👉 **Quand tu écris `handleClick(index)` dans JSX, tu *exécutes* la fonction immédiatement**.
> Ce n’est pas une fonction que React appellera plus tard. C’est **le résultat du retour** de `handleClick(index)`.

---

### 🔍 Voyons un exemple simple :

#### Si tu fais :

```jsx
<button onClick={handleClick(0)}>Clique-moi</button>
```

Et que `handleClick` est ceci :

```js
function handleClick(index) {
  console.log("Bouton cliqué avec index :", index);
  return function () {
    console.log("Callback exécuté");
  };
}
```

Alors au **moment du rendu**, `handleClick(0)` est exécutée **tout de suite** ⇒ affiche :

```
Bouton cliqué avec index : 0
```

Ce que React reçoit, c’est seulement **le retour** de cette fonction, soit :

```js
function () {
  console.log("Callback exécuté");
}
```

Donc `onClick` reçoit une **fonction valide**, mais **tu as déjà exécuté du code** lors du rendu. Ce n’est pas ce qu’on veut ici.

---

## 🛑 Pourquoi est-ce un problème ?

Parce que ce que tu veux, c’est :

* Que `handleClick(index)` **ne soit appelée qu’au moment du clic**
* Pas **pendant le rendu initial du composant**

---

## ✅ Solution correcte : passer une fonction

Tu dois donc **retourner une fonction** et laisser React l’exécuter plus tard, **quand l’événement se produit**.

```jsx
<button onClick={() => handleClick(index)}>Clique-moi</button>
```

ou, dans ton cas optimisé avec closure :

```jsx
<button onClick={handleClick(index)}>Clique-moi</button>
```

Et dans ce cas, `handleClick(index)` retourne une fonction **sans l'exécuter tout de suite**, par exemple :

```js
const handleClick = (index) => (e) => {
  // Exécuté uniquement lors du clic
};
```

---

## 🧠 Analogie simple :

### Mauvais :

```js
onClick={alert("Clic !")} // Appelle alert TOUT DE SUITE 😱
```

### Bon :

```js
onClick={() => alert("Clic !")} // Appelle alert QUAND on clique ✅
```

---

## ✅ Résumé

| Écriture                                                                | Résultat                                         |
| ----------------------------------------------------------------------- | ------------------------------------------------ |
| `onClick={handleClick(index)}`                                          | ❌ Appelle `handleClick` au **rendu**             |
| `onClick={() => handleClick(index)}`                                    | ✅ Appelle `handleClick` au **clic**              |
| `onClick={handleClick(index)}` (SI `handleClick` RETOURNE une fonction) | ✅ (ton cas) : bon si bien géré comme une closure |

---

Tu veux qu’une **fonction soit passée**, pas qu’elle soit **appelée immédiatement**. D’où l’importance de retourner une fonction dans `handleClick`.

Souhaites-tu un exemple en console ou dans un petit sandbox interactif pour mieux le visualiser ? */
