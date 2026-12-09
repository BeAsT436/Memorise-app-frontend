import { Button } from "@/components/ui/button";
import { Card } from "@/components/Card";
import { Input } from "@/components/ui/input";
import { logout } from "@/redux/authSlice";
import { useAppDispatch } from "@/redux/store";
import { FC, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  CheckIcon,
  PencilIcon,
  ArrowLeftEndOnRectangleIcon,
} from "@heroicons/react/24/solid";
import { fetchMyMemories, selectMemoriesState } from "@/redux/memorySlice";
import { selectUserState, updateUser } from "@/redux/userSlice";
// import { uploadImg } from "@/utils/uploadImg";
import { MemoryForm } from "@/components/MemoryForm";
import { baseAvatar } from "@/consts/baseAvatar";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export const Profile: FC = () => {
  const { user } = useSelector(selectUserState);
  const { myMemories } = useSelector(selectMemoriesState);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [isUpload, _setIsUpload] = useState(false);
  const [avatar, setAvatar] = useState(user?.avatar || baseAvatar);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMyMemories());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setAvatar(user.avatar);
    }
  }, [user]);

  if (!user?.id) return null;

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSave = () => {
    dispatch(updateUser({ name, email, avatar, id: user?.id }));
    setIsEditing(false);
  };

  // const handleChangeAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];

  //   if (!file) return;

  //   setIsUpload(true);

  //   const URL = await uploadImg(file);
  //   if (URL) {
  //     setAvatar(URL);
  //   }
  //   setIsUpload(false);
  // };

  return (
    <div className="w-full p-4 bg-inherit space-y-4">
      <div className="flex items-center justify-between p-6 bg-slate-500 rounded-lg">
        <div className="flex items-center space-x-4">
          <div>
            {isEditing ? (
              <Button
                onClick={handleSave}
                className="w-8 h-8 md:w-16 md:h-16 rounded-full"
              >
                <CheckIcon />
              </Button>
            ) : (
              <Button
                className="w-8 h-8 md:w-16 md:h-16 rounded-full"
                onClick={() => {
                  setName(user.name);
                  setEmail(user.email);
                  setIsEditing(true);
                }}
              >
                <PencilIcon />
              </Button>
            )}
          </div>
          <img
            className="w-8 h-8 md:w-16 md:h-16 rounded-full object-cover"
            src={avatar}
            alt=""
          />
          {/* {isEditing && (
            <div>
              <input
                onChange={handleChangeAvatar}
            className="hidden"
                type="file"
                accept="image/*"
              />
              <Button>change</Button>
            </div>
          )} */}

          {isEditing ? (
            <div className="flex flex-col gap-2">
              <Input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
              <Input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
              {isUpload && (
                <p className="text-white text-xs">Uploading avatar...</p>
              )}
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-semibold text-white">{user?.name}</h2>
              <p className="text-white/70">{user?.email}</p>
            </div>
          )}
        </div>
        <div className="flex gap-8">
          <LanguageSwitcher />
          <Button variant={"destructive"} onClick={handleLogout}>
            <ArrowLeftEndOnRectangleIcon className="!size-6" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {myMemories.map((memory) => (
          <Card memory={memory} key={memory.id} />
        ))}
      </div>
      <MemoryForm />
    </div>
  );
};
