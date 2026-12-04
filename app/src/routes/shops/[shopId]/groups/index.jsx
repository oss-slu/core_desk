import React, { useEffect } from "react";
import { Loading } from "#loading";
import { shopSidenavItems } from "..";
import { Page } from "#page";
import { useAuth, useBillingGroups, useShop } from "#hooks";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Util } from "tabler-react-2";
import { Button } from "#button";
import { useModal } from "#modal";
import { CreateBillingGroup } from "../../../../components/billingGroup/CreateBillingGroup";
import { Table } from "#table";
import moment from "moment";
import { MOMENT_FORMAT } from "#constants";
import { Price } from "#renderPrice";
import { SearchBar } from "../../../../components/searchBar/SearchBar";
import { sortByTitle } from "../../../../util/sortByTitle";
import { useSessionState } from "../../../../hooks/useSessionState";

export const BillingGroupsPage = () => {
  const { shopId } = useParams();
  const [searchTerm, setSearchTerm] = useSessionState(
    `filters:${shopId}:groups:searchTerm`,
    ""
  );
  const navigate = useNavigate();
  const { user } = useAuth();
  const { userShop } = useShop(shopId);
  const canCreateBillingGroups =
    user?.admin ||
    userShop.accountType === "ADMIN" ||
    userShop.accountType === "OPERATOR" ||
    userShop.accountType === "GROUP_ADMIN";
  const { billingGroups, loading, createBillingGroup, opLoading } =
    useBillingGroups(shopId);

  const filteredBillingGroups = sortByTitle(billingGroups)
    .filter((billingGroup) =>
      billingGroup.title?.toLowerCase().includes(searchTerm.trim().toLowerCase()),
    );

  const { modal, ModalElement, update } = useModal({
    title: "Create Billing Group",
    text: (
      <CreateBillingGroup
        userShop={userShop}
        createBillingGroup={createBillingGroup}
        opLoading={opLoading}
        user={user}
        onCreated={(id) => navigate(`/shops/${shopId}/billing-groups/${id}`)}
      />
    ),
  });

  useEffect(() => {
    update();
  }, [opLoading, userShop?.id, user?.id]);

  if (loading)
    return (
      <Page
        sidenavItems={shopSidenavItems(
          "Billing Groups",
          shopId,
          user.admin,
          userShop.accountType,
          userShop.balance < 0,
          userShop.hasBusinessManagerRole,
        )}
      >
        <Loading />
      </Page>
    );

  return (
    <Page
      sidenavItems={shopSidenavItems(
        "Billing Groups",
        shopId,
        user.admin,
        userShop.accountType,
        userShop.balance < 0,
        userShop.hasBusinessManagerRole,
      )}
    >
      {ModalElement}
      <Util.Row justify="between" align="center">
        <h1>Billing Groups</h1>
        {canCreateBillingGroups && (
          <Button onClick={modal}>Create Billing Group</Button>
        )}
      </Util.Row>
      <Util.Spacer size={1} />
      <SearchBar
        label="Search Billing Groups"
        placeholder="Ex: Materials Lab"
        initialValue={searchTerm}
        onSearch={setSearchTerm}
      />
      <Table
        columns={[
          {
            label: "Title",
            accessor: "title",
            render: (title, context) => (
              <Link to={`/shops/${shopId}/billing-groups/${context.id}`}>
                {title}
              </Link>
            ),
          },
          {
            label: "Created at",
            accessor: "createdAt",
            render: (date) => moment(date).format(MOMENT_FORMAT),
          },
          {
            label: "User Count",
            accessor: "userCount",
          },
          {
            label: "Admin",
            accessor: "adminUsers",
            render: (adminUsers) => adminUsers[0]?.name,
          },
          {
            label: "Balance",
            accessor: "balance",
            render: (balance) => <Price value={balance || 0} icon />,
          },
        ]}
        data={filteredBillingGroups}
      />
    </Page>
  );
};