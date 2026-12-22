import PublikLayout from '../../../Layouts/PublikLayout';
import HeroSection from './components/HeroSection';
import VisiPilarSection from './components/VisiPilarSection';
import StatistikSection from './components/StatistikSection';
import SosmedSection from './components/SosmedSection';

export default function Index({
    hero = {},
    marquee = {},
    vision = {},
    stats = {},
    sosmed = {},
}) {
    return (
        <PublikLayout title={`${hero.title || 'Beranda'} — MTS Riyadlul Ulum`}>
            <HeroSection hero={hero} marquee={marquee} />
            <VisiPilarSection vision={vision} />
            <StatistikSection stats={stats} />
            <SosmedSection sosmed={sosmed} />
        </PublikLayout>
    );
}
