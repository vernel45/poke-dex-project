import React from "react";

const Skeleton = () => {
  return (
    <div className="pokemon__card skeleton">
      <div className="skeleton__id">
        <div className="skeleton__img">
          <div className="skeleton__name">
            <div className="skeleton__types">
              <div className="skeleton__height--weight">
                <div className="skeleton__details"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
