export function VideoCard({id, title, context}: {id: string; title: string; context: string}) {
  return <article className="video-card"><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={title} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div><div><h3>{title}</h3><p>{context}</p></div></article>
}
