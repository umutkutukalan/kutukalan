import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useMusics } from "../hooks/useMusics";
import type { Music } from "../context/AudioPlayerContext";
import MusicForm, {
  type SubmitData,
  type UpdateMusicPayload,
} from "../components/musics/MusicForm";
import { getMusicByIdService } from "../services/musicServices";
import { SEO } from "../components/common/SEO";

export const UpdateMusic = () => {
  const { id } = useParams();
  const { updateMusic, loading } = useMusics();
  const [music, setMusic] = useState<Music | null>(null);

  const mapMusicToPayload = (music: Music): UpdateMusicPayload => ({
    title: music.title ?? "",
    musicImg: music.musicImg ?? "",
    producer: music.producer ?? "",
    album: music.album ?? "",
    featuredArtists: music.featuredArtists ?? [],
    releaseDate: music.releaseDate ?? "",
  });

  useEffect(() => {
    getMusicByIdService(Number(id)).then((r) => setMusic(r.data));
  }, [id]);

  console.log("music: ", music);

  const handleUpdateSubmit = async (data: SubmitData) => {
    await updateMusic(data as UpdateMusicPayload, Number(id));
  };

  if (!music)
    return (
      <>
        <SEO title="Şarkı Düzenle" noIndex={true} />
        <div>Yükleniyor...</div>
      </>
    );

  return (
    <>
      <SEO title={`Şarkıyı Düzenle`} noIndex={true} />
      <MusicForm
        mode="update"
        initialData={mapMusicToPayload(music)}
        loading={loading}
        onSubmit={handleUpdateSubmit}
      />
    </>
  );
};
