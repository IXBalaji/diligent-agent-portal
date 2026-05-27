import { Link } from 'react-router-dom'
import { useHomePageData } from '../hooks/useHomePageData'
import { HeroSlider } from '../components/home/HeroSlider'

export function HomePage() {
  const { data } = useHomePageData()

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider slides={data?.heroSlides} />

      {/* Content Sections — 2-column grid matching v1 .homepage_widgets layout */}
      <div className="px-[15px] pt-5">
        {/* Row 1: Letting Agents + Our Unrivalled Approach */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Letting Agents — widget with background image, bright pink */}
          <div className="widget image bright">
            <h3 className="widget_title font-heading">
              <img src="/images/widgets/widget_letting_agents_icon.png" alt="" className="widget_icon h-[40px] w-[40px]" />
              Letting Agents
            </h3>
            <div className="widget_body widget_id1">
              <p>
                Give your business the competitive edge by using the unique range of products and services. Check our rates and see for yourself.
              </p>
            </div>
            <div className="widget_footer">
              <Link to="/letting-agent-information">
                Find out more ...
              </Link>
            </div>
          </div>

          {/* Our Unrivalled Approach — beige widget */}
          <div className="widget no_image">
            <h3 className="widget_title font-heading">
              Our Unrivalled Approach
            </h3>
            <div className="widget_body">
              <p><strong>We offer More Approved Applications Which Are Safe And We Protect You Thereafter!</strong></p>
              <ul className="ticks">
                <li>Maximum Approval Rates</li>
                <li>Backup Support Included As Standard</li>
                <li>Extensive Range of Rent And Legal Protection Policies</li>
                <li>Clear And Concise Reports</li>
                <li>An Agent-Only Service</li>
                <li>Great Value</li>
              </ul>
            </div>
            <div className="widget_footer">
              <Link to="/what-makes-us-different" className="diligent_link">
                What makes <span>Diligent &nbsp; &nbsp;</span>different?
              </Link>
            </div>
          </div>
        </div>

        {/* Row 2: Agent Portal + Tenants */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Agent Portal — form widget (purple header, small) */}
          <div className="widget form form_small no_image">
            <h3 className="widget_title font-heading">
              Agent Portal
            </h3>
            <div className="widget_body widget_id4">
              <p>
                The Agent Portal is a free service designed exclusively for our agents and includes; free online searches, 24/7 tenancy updates, bespoke forms, the ability to send & receive online application forms, report downloads and more!
              </p>
              <p className="link">
                <Link to="/agent-login" className="progress_btn">Click here<span></span></Link>
              </p>
            </div>
          </div>

          {/* Tenants — form widget (purple header, small) */}
          <div className="widget form form_small no_image">
            <h3 className="widget_title font-heading">
              Tenants
            </h3>
            <div className="widget_body widget_id4">
              <p>
                The progress of your application can be checked on-line with the Application Tracker service. Simply click the link below and follow the instructions.
              </p>
              <p className="link">
                <Link to="/application-tracker" className="progress_btn">Click here<span></span></Link>
              </p>
            </div>
          </div>
        </div>

        {/* Row 3: Landlord's Information + Tenant's Information */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Landlord's Information — widget with background image */}
          <div className="widget image">
            <h3 className="widget_title font-heading">
              <img src="/images/widgets/widget_landlords_information_icon.png" alt="" className="widget_icon h-[40px] w-[40px]" />
              Landlord's Information
            </h3>
            <div className="widget_body widget_id5">
              <p>Protect yourself by ensuring your letting agency uses Diligent.</p>
              <p>We know how important rental income is, we ensure you a great tenant experience.</p>
            </div>
            <div className="widget_footer">
              <Link to="/landlords-information">
                Find out more ...
              </Link>
            </div>
          </div>

          {/* Tenant's Information — widget with background image */}
          <div className="widget image">
            <h3 className="widget_title font-heading">
              <img src="/images/widgets/widget_tenants_information_icon.png" alt="" className="widget_icon h-[40px] w-[40px]" />
              Tenant's Information
            </h3>
            <div className="widget_body widget_id6">
              <p>We understand the stresses involved in moving...</p>
              <p>Diligent will complete your application quickly and efficiently, so you can make the most of your new home.</p>
              <p>We provide tenant reference checks for the whole of the UK including in London and the South East and areas such as Barking, Dagenham, Barnet, Bexley, Brent, Bromley, Camden, Chelsea, Croydon, Ealing, Enfield, Fulham, Greenwich, Hackney, Haringey, Hammersmith, Hillingdon, Islington, Kensington, Kingston-Upon-Thames, Lambeth, Lewisham, Merton, Newton, Richmond-Upon-Thames, Southwark, Sutton, Tower Hamlets, Waltham Forest, Wandsworth and Westminster.</p>
            </div>
            <div className="widget_footer">
              <Link to="/tenants-information">
                Find out more ...
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic sections from CMS */}
      {data?.sections?.map((section) => (
        <div key={section.id} className="px-[15px] pt-5">
          <div className="widget form no_image">
            <h3 className="widget_title font-heading">{section.title}</h3>
            <div className="widget_body">
              <p>{section.description}</p>
              {section.linkUrl && section.linkText && (
                <p><Link to={section.linkUrl}>{section.linkText}</Link></p>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Bottom spacing */}
      <div className="pb-5" />
    </div>
  )
}
