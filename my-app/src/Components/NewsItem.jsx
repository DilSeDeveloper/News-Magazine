import image from '../assets/news.jpg';

const NewsItem = ({ title, description, src, url }) => {
  return (
    <div
      className="card bg-dark text-light b-3 d-inline-block my-3 mx-3"
      style={{ maxWidth: "345px" }}
    >
      <img
        src={src || image}
        onError={(e) => { e.target.src = image }}
        className="card-img-top"
        alt="news"
        style={{ height: "200px", width: "100%", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5 className="card-title">{title.slice(0, 50)}</h5>
        <p className="card-text">
          {description ? description.slice(0, 90) : "News description not available."}
        </p>
        <a href={url} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
