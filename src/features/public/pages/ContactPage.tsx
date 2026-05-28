import { PageBanner } from '../../../shared/components/layout/PageBanner'

export function ContactPage() {
  return (
    <div>
      <PageBanner fallbackSrc="/images/banners/banner_contact_us.jpg" />

      <div id="main-content" className="px-[15px]">
        <div className="flex flex-col md:flex-row">
          {/* Content column — 7/12 with border-right */}
          <article id="article_content" className="border-right md:w-7/12 md:pr-5">
            <h2 className="title font-heading">Contact Us</h2>

            <div className="contact_info">
              T: <a href="tel:02030393990">020 3039 3990</a><br />
              E: <a href="mailto:info@DiligentServices.co.uk">info@DiligentServices.co.uk</a><br />
              F: 020 3039 3220
            </div>

            <p>
              1 Crossfield Chambers<br />
              Gladbeck Way<br />
              Enfield<br />
              EN2 7HT
            </p>

            <div id="googlemap">
              <iframe
                src="https://maps.google.co.uk/maps?q=Hertfordshire&oe=utf-8&client=firefox-a&channel=sb&ie=UTF8&hq=&hnear=Hertfordshire,+United+Kingdom&t=m&ll=51.9000,0.2000&spn=0.059344,0.078964&z=12&iwloc=A&output=embed"
                width="550"
                height="280"
                style={{ border: 0 }}
                scrolling="no"
                loading="lazy"
                title="Diligent office location"
              />
              <br />
              <small>
                <a
                  href="https://maps.google.co.uk/maps?q=Hertfordshire&oe=utf-8&client=firefox-a&channel=sb&ie=UTF8&hq=&hnear=Hertfordshire,+United+Kingdom&t=m&ll=51.9000,0.2000&spn=0.059344,0.078964&z=12&iwloc=near&source=embed"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#0000FF', textAlign: 'left' }}
                >
                  View Larger Map
                </a>
              </small>
            </div>
          </article>

          {/* Sidebar column — 5/12 empty */}
          <aside id="sidebar" className="md:w-5/12 md:pl-5" />
        </div>
      </div>
    </div>
  )
}

