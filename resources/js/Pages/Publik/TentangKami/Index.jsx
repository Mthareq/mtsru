import PublikLayout from '../../../Layouts/PublikLayout';
import HeroSection from './components/HeroSection';
import VisiSection from './components/VisiSection';
import MisiSection from './components/MisiSection';
import SejarahSection from './components/SejarahSection';
import SebaranLulusanSection from './components/SebaranLulusanSection';
import ParaGuruSection from './components/ParaGuruSection';

export default function Index({
    hero = {},
    visi = {},
    misi = {},
    sejarah = {},
    sebaran = {},
    guru = {},
}) {
    return (
        <PublikLayout title={`Tentang Kami — ${hero.title || 'MTS Riyadlul Ulum'}`}>
            <HeroSection hero={hero} />
            <VisiSection visi={visi} />
            <MisiSection misi={misi} />
            <SejarahSection sejarah={sejarah} />
            <SebaranLulusanSection sebaran={sebaran} />
            <ParaGuruSection guru={guru} />
        </PublikLayout>
    );
}
