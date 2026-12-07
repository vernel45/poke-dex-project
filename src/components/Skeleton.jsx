import React from "react";

const Skeleton = () => {
  return (
    <div className="pokemon__card skeleton">

      <div className="skeleton__id"></div>

      <div className="skeleton__img"></div>

      <div className="skeleton__name"></div>

      <div className="skeleton__types">
        <div className="skeleton__type"></div>
        <div className="skeleton__type"></div>
      </div>

      <div className="skeleton__height--weight">
        <div className="skeleton__height"></div>
        <div className="skeleton__weight"></div>
      </div>

      <div className="skeleton__details"></div>

    </div>
  );
};

export default Skeleton;