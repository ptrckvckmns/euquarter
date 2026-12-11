import { Route, Routes } from 'react-router-dom';
import { MetaProvider } from '@/lib/meta';
import { Layout } from '@/components/Layout';
import Home from '@/pages/Home';
import Directory from '@/pages/Directory';
import ListingDetail from '@/pages/ListingDetail';
import Events from '@/pages/Events';
import About from '@/pages/About';
import Advertise from '@/pages/Advertise';
import Guide from '@/pages/Guide';
import GuideChapter from '@/pages/GuideChapter';
import Share from '@/pages/Share';
import Admin from '@/pages/Admin';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <MetaProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/directory/:slug" element={<ListingDetail />} />
          <Route path="/events" element={<Events />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/guide/:slug" element={<GuideChapter />} />
          <Route path="/about" element={<About />} />
          <Route path="/advertise" element={<Advertise />} />
          <Route path="/share" element={<Share />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </MetaProvider>
  );
}
