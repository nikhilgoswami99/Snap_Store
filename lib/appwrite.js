import { Alert } from "react-native";
import { Client, Account, ID, Avatars, TablesDB, Query } from "react-native-appwrite";

export const appwriteConfig = {
  endpoint: "https://sgp.cloud.appwrite.io/v1",
  platform: "com.jsm.aora",
  projectID: "692691be000e09d4a1d9",
  databaseID: "692696410020474b5d36",
  usersTableID: "users",
  videosTableID: "videos",
  storageID: "69269c1e0020b42ecaaf",
};

const client = new Client();

client
  .setEndpoint(appwriteConfig.endpoint)
  .setProject(appwriteConfig.projectID)
  .setPlatform(appwriteConfig.platform);

const account = new Account(client);
const avatar = new Avatars(client);
const tables = new TablesDB(client);

// Register User:-

export const createUser = async (form) => {
  try {
    const newAccount = await account.create(
      ID.unique(),
      form.email,
      form.password,
      form.username
    );

    if (!newAccount) throw new Error("Account creation failed");

    const avatarURL = `https://ui-avatars.com/api/?name=${encodeURIComponent(
      form.username
    )}&background=random`;

    const newUser = await tables.createRow({
      databaseId: appwriteConfig.databaseID,
      tableId: appwriteConfig.usersTableID,
      rowId: ID.unique(),
      data: {
        userName: form.username,
        email: form.email,
        avatar: avatarURL,
        accountID: newAccount.$id,
      },
    });

    return newUser;
  } catch (error) {
    throw new Error(error);
  }
};

// Login User:-

export const loginUser = async ({ email, password }) => {
  try {
    const session = await account.createEmailPasswordSession(email, password);

    return session;
  } catch (error) {
    throw new Error(error);
  }
};

// Get Current Account:-

export const getAccount = async () => {
  try {
    const currentUser = await account.get();
    return currentUser;
  } catch (error) {
    throw new Error(error);
  }
};

// Get Current User

export const getCurrentUser = async () => {
  try {
    const currentUser = await getAccount();
    if (!currentUser) throw Error;

    const allRows = await tables.listRows({
      databaseId: appwriteConfig.databaseID,
      tableId: appwriteConfig.usersTableID,
      queries: [
        Query.equal("accountID", currentUser.$id)
      ],
    });

    if (allRows.rows.length === 0) return null;

    return allRows.rows[0];

  } catch (error) {
    console.log(error);
  }
};

