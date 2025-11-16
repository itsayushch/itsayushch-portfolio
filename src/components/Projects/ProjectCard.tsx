import { Project } from '@/lib/types'
import Image from 'next/image'
import { Earning, GithubIcon, Likes, PreviewIcon, Star, Timer } from '../../utils/icons'

const IconText: React.FC<{ icon: string; text: string }> = ({ icon, text }) => (
  <li className="flex items-center gap-1.5">
    <Image src={icon} alt={text} className="size-4 md:size-[18px] opacity-70" />
    <span className="text-tertiary-content text-xs md:text-sm font-medium">{text}</span>
  </li>
)

interface ProjectCardProps {
  data: Project
}

const ProjectCard: React.FC<ProjectCardProps> = ({ data }) => {
  const {
    title,
    shortDescription,
    visitors,
    earned,
    ratings,
    githubStars,
    numberOfSales,
    livePreview,
    githubLink,
    siteAge,
    type,
    cover,
  } = data

  return (
    <div className="group relative bg-secondary/40 backdrop-blur-sm border-border/50 hover:border-accent/30 flex flex-col rounded-2xl border transition-all duration-300 ease-out hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-1 overflow-hidden">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Cover Image */}
      <div className="relative w-full h-48 overflow-hidden bg-gradient-to-br from-primary/50 to-secondary">
        <Image
          src={cover}
          width={400}
          height={200}
          alt={`${title} cover`}
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
        
        {/* Type badge */}
        {type && (
          <div className="absolute top-4 right-4">
            <span
              className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border ${
                type === 'New 🔥'
                  ? 'bg-tag/20 text-tag border-tag/30 animate-blink'
                  : 'bg-accent/20 text-accent border-accent/30'
              }`}>
              {type}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col p-6 gap-4">
        {/* Title */}
        <div>
          <h3 className="text-secondary-content text-xl md:text-2xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">
            {title}
          </h3>
          
          {/* Stats */}
          {((visitors || numberOfSales) || siteAge || earned || (ratings || githubStars)) && (
            <ul className="flex flex-wrap gap-3 md:gap-4">
              {(visitors || numberOfSales) && (
                <IconText text={(visitors || numberOfSales)?.toString() || ''} icon={Likes} />
              )}
              {siteAge && <IconText text={siteAge} icon={Timer} />}
              {earned && <IconText text={earned} icon={Earning} />}
              {(ratings || githubStars) && (
                <IconText text={(ratings || githubStars)?.toString() || ''} icon={Star} />
              )}
            </ul>
          )}
        </div>

        {/* Description */}
        <div className="flex-1">
          <p className="text-primary-content/80 text-sm md:text-base leading-relaxed line-clamp-4">
            {shortDescription}
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 pt-2 border-t border-border/30">
          {livePreview && (
            <a
              href={livePreview}
              className="group/link flex items-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg text-sm font-medium transition-all duration-200 hover:gap-3"
              target="_blank"
              rel="noopener noreferrer">
              <PreviewIcon className="w-4 h-4 md:w-[18px] md:h-[18px]" />
              <span>Live Demo</span>
              <svg className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              className="group/link flex items-center gap-2 px-4 py-2 bg-secondary-content/5 hover:bg-secondary-content/10 text-secondary-content rounded-lg text-sm font-medium transition-all duration-200 hover:gap-3"
              target="_blank"
              rel="noopener noreferrer">
              <GithubIcon className="w-4 h-4 md:w-[18px] md:h-[18px]" />
              <span>Source Code</span>
              <svg className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
